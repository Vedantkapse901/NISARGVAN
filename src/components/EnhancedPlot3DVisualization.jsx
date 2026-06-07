import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './EnhancedPlot3DVisualization.css'

function EnhancedPlot3DVisualization({ plots, onPlotSelect, selectedGroup }) {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const plotObjectsRef = useRef([])
  const [hoveredPlot, setHoveredPlot] = useState(null)
  const [stats, setStats] = useState({
    totalValue: 0,
    availablePlots: 0,
    reservedPlots: 0,
    soldPlots: 0
  })

  // Group colors with intensity mapping
  const groupColors = {
    'A': { main: 0xffd700, intensity: 1 },
    'B': { main: 0x87ceeb, intensity: 2 },
    'C': { main: 0x90ee90, intensity: 3 },
    'D': { main: 0xffa07a, intensity: 4 },
    'E': { main: 0xdda0dd, intensity: 2 },
    'F': { main: 0xf0e68c, intensity: 3 },
    'G': { main: 0xffc0cb, intensity: 5 }
  }

  // Calculate statistics
  useEffect(() => {
    if (plots && plots.length > 0) {
      const totalValue = plots.reduce((sum, p) => sum + (p.price || 0), 0)
      const availablePlots = plots.filter(p => p.status === 'Available').length
      const reservedPlots = plots.filter(p => p.status === 'Reserved').length
      const soldPlots = plots.filter(p => p.status === 'Sold').length

      setStats({
        totalValue,
        availablePlots,
        reservedPlots,
        soldPlots
      })
    }
  }, [plots])

  useEffect(() => {
    if (!containerRef.current) return

    // Scene Setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf0ebe0)
    scene.fog = new THREE.Fog(0xf0ebe0, 200, 1000)
    sceneRef.current = scene

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(25, 20, 25)
    camera.lookAt(0, 0, 0)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowShadowMap
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Enhanced Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(30, 40, 30)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 4096
    directionalLight.shadow.mapSize.height = 4096
    directionalLight.shadow.camera.left = -100
    directionalLight.shadow.camera.right = 100
    directionalLight.shadow.camera.top = 100
    directionalLight.shadow.camera.bottom = -100
    directionalLight.shadow.camera.far = 200
    scene.add(directionalLight)

    // Enhanced Ground
    const groundGeometry = new THREE.PlaneGeometry(150, 150)
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0xd4af8e,
      roughness: 0.6,
      metalness: 0.1
    })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    // River
    const riverGeometry = new THREE.PlaneGeometry(35, 150)
    const riverMaterial = new THREE.MeshStandardMaterial({
      color: 0x4a90e2,
      roughness: 0.3,
      metalness: 0.2
    })
    const river = new THREE.Mesh(riverGeometry, riverMaterial)
    river.rotation.x = -Math.PI / 2
    river.position.set(50, 0.05, 0)
    river.receiveShadow = true
    scene.add(river)

    // River Label
    const canvasTexture = document.createElement('canvas')
    canvasTexture.width = 512
    canvasTexture.height = 128
    const ctx = canvasTexture.getContext('2d')
    ctx.fillStyle = '#ffffff'
    ctx.font = 'bold 48px Arial'
    ctx.textAlign = 'center'
    ctx.fillText('KALU RIVER', 256, 70)

    const texture = new THREE.CanvasTexture(canvasTexture)
    const labelGeometry = new THREE.PlaneGeometry(20, 5)
    const labelMaterial = new THREE.MeshBasicMaterial({ map: texture })
    const riverLabel = new THREE.Mesh(labelGeometry, labelMaterial)
    riverLabel.position.set(50, 5, 0)
    scene.add(riverLabel)

    // Create 3D Plot Boxes with Enhanced Visuals
    plotObjectsRef.current = []

    if (plots && plots.length > 0) {
      plots.forEach((plot, index) => {
        const group = plot.group || 'A'
        const colorData = groupColors[group] || { main: 0xcccccc, intensity: 1 }

        // Adjust height based on price/status
        let heightMultiplier = 1
        if (plot.status === 'Sold') heightMultiplier = 1.3
        if (plot.status === 'Reserved') heightMultiplier = 1.1

        const plotWidth = (plot.width || 20) / 10
        const plotLength = (plot.length || 30) / 10
        const plotHeight = 2 * heightMultiplier

        // Create group-based geometry
        const geometry = new THREE.BoxGeometry(plotWidth, plotHeight, plotLength)
        const material = new THREE.MeshStandardMaterial({
          color: colorData.main,
          roughness: 0.5,
          metalness: 0.3,
          emissive: colorData.main,
          emissiveIntensity: 0.2
        })

        const plotMesh = new THREE.Mesh(geometry, material)
        plotMesh.castShadow = true
        plotMesh.receiveShadow = true

        // Position in grid
        const posX = (index % 10) * 3.5 - 18
        const posZ = Math.floor(index / 10) * 3.5 - 15
        plotMesh.position.set(posX, plotHeight / 2, posZ)

        plotMesh.userData = {
          plotId: plot.id,
          plotName: plot.name,
          group: group,
          price: plot.price,
          size: plot.size,
          status: plot.status,
          index: index
        }

        // Add fencing if enabled
        if (plot.fenced) {
          const fenceGeometry = new THREE.EdgesGeometry(geometry)
          const fenceLine = new THREE.LineSegments(
            fenceGeometry,
            new THREE.LineBasicMaterial({ color: 0x000000, linewidth: 3 })
          )
          plotMesh.add(fenceLine)
        }

        scene.add(plotMesh)
        plotObjectsRef.current.push(plotMesh)

        // Add label on top
        createPlotLabel(plot.name, posX, plotHeight + 1, posZ, group, scene)
      })
    }

    function createPlotLabel(text, x, y, z, group, scene) {
      const canvas = document.createElement('canvas')
      canvas.width = 256
      canvas.height = 256

      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, 256, 256)
      ctx.fillStyle = '#ffffff'
      ctx.font = 'bold 80px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, 128, 128)

      const texture = new THREE.CanvasTexture(canvas)
      const geometry = new THREE.PlaneGeometry(1, 1)
      const material = new THREE.MeshBasicMaterial({ map: texture })
      const label = new THREE.Mesh(geometry, material)
      label.position.set(x, y, z)
      scene.add(label)
    }

    // Mouse interaction
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    const onMouseMove = (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(plotObjectsRef.current)

      if (intersects.length > 0) {
        const hoveredObj = intersects[0].object
        setHoveredPlot(hoveredObj.userData)
      } else {
        setHoveredPlot(null)
      }
    }

    const onMouseClick = (event) => {
      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(plotObjectsRef.current)

      if (intersects.length > 0) {
        const selectedObj = intersects[0].object
        onPlotSelect(selectedObj.userData)
      }
    }

    renderer.domElement.addEventListener('mousemove', onMouseMove)
    renderer.domElement.addEventListener('click', onMouseClick)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)

      // Highlight hovered plot
      plotObjectsRef.current.forEach(plot => {
        if (hoveredPlot && plot.userData.plotId === hoveredPlot.plotId) {
          plot.material.emissiveIntensity = 0.5
          plot.scale.set(1.05, 1.05, 1.05)
        } else {
          plot.material.emissiveIntensity = 0.2
          plot.scale.set(1, 1, 1)
        }
      })

      renderer.render(scene, camera)
    }

    animate()

    // Handle window resize
    const handleResize = () => {
      if (!containerRef.current) return
      const width = containerRef.current.clientWidth
      const height = containerRef.current.clientHeight
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      renderer.setSize(width, height)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('mousemove', onMouseMove)
      renderer.domElement.removeEventListener('click', onMouseClick)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [plots, onPlotSelect, hoveredPlot])

  return (
    <div className="enhanced-3d-container">
      <div ref={containerRef} className="3d-canvas" />

      {/* Statistics Panel */}
      <div className="stats-panel">
        <h3>NISARGAVAN</h3>
        <div className="stat-item">
          <span>Total Value</span>
          <strong>₹{(stats.totalValue / 10000000).toFixed(1)}Cr</strong>
        </div>
        <div className="stat-item">
          <span>Available</span>
          <strong>{stats.availablePlots}</strong>
        </div>
        <div className="stat-item">
          <span>Reserved</span>
          <strong>{stats.reservedPlots}</strong>
        </div>
        <div className="stat-item">
          <span>Sold</span>
          <strong>{stats.soldPlots}</strong>
        </div>
      </div>

      {/* Hover Info */}
      {hoveredPlot && (
        <div className="hover-info">
          <h4>{hoveredPlot.plotName}</h4>
          <p>Group: {hoveredPlot.group}</p>
          <p>Price: ₹{(hoveredPlot.price / 100000).toFixed(1)}L</p>
          <p>Status: {hoveredPlot.status}</p>
        </div>
      )}

      {/* Legend */}
      <div className="legend-panel">
        <h4>Groups</h4>
        {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(group => (
          <div key={group} className="legend-item">
            <span
              className="legend-color"
              style={{
                backgroundColor: `#${Object.values(groupColors[group].main).toString(16).padStart(6, '0')}`
              }}
            ></span>
            <span>Group {group}</span>
          </div>
        ))}
      </div>

      {/* Info Text */}
      <div className="info-text">
        <p>🖱️ Click plots to view details | 📱 Scroll to zoom</p>
      </div>
    </div>
  )
}

export default EnhancedPlot3DVisualization
