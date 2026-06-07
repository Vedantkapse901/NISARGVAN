import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './TopDownPlot3DLayout.css'

function TopDownPlot3DLayout({ layoutData, onPlotSelect }) {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const [selectedPlot, setSelectedPlot] = useState(null)

  // Group colors
  const groupColors = {
    'A': 0xD4A574,  // Brown/tan
    'B': 0xD4A574,
    'C': 0xD4A574,
    'Road': 0x333333,
    'Park': 0x90EE90,
    'Water': 0x4A90E2
  }

  useEffect(() => {
    if (!containerRef.current || !layoutData) return

    console.log('TopDownPlot3DLayout - Rendering with', layoutData.plots?.length, 'plots')

    // Scene Setup - TOP DOWN VIEW
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x90EE90) // Green background
    sceneRef.current = scene

    // Camera - ORTHOGRAPHIC for bird's eye view
    const width = containerRef.current.clientWidth
    const height = containerRef.current.clientHeight
    const aspectRatio = width / height

    const camera = new THREE.OrthographicCamera(
      -200 * aspectRatio,
      200 * aspectRatio,
      200,
      -200,
      0.1,
      1000
    )
    camera.position.set(0, 100, 0) // Looking straight down
    camera.lookAt(0, 0, 0)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(width, height)
    renderer.shadowMap.enabled = true
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting - From above for top-down
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.9)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.5)
    directionalLight.position.set(0, 150, 0)
    scene.add(directionalLight)

    // Ground plane - scaled up
    const groundGeometry = new THREE.PlaneGeometry(600, 600)
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x90EE90,
      roughness: 0.8
    })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = 0
    scene.add(ground)

    // Create roads first (so they're under plots)
    if (layoutData.roads) {
      layoutData.roads.forEach(road => {
        createRoad(road, scene)
      })
    }

    // Create special areas
    if (layoutData.specialAreas) {
      layoutData.specialAreas.forEach(area => {
        createSpecialArea(area, scene)
      })
    }

    // Create plots
    if (layoutData.plots && layoutData.plots.length > 0) {
      console.log('Creating', layoutData.plots.length, 'plots')
      layoutData.plots.forEach(plot => {
        createPlot3D(plot, scene)
      })
    }

    function createRoad(road, scene) {
      const scale = 2
      const geometry = new THREE.BoxGeometry(road.width * scale, 0.2, road.length * scale)
      const material = new THREE.MeshStandardMaterial({
        color: groupColors['Road'],
        roughness: 0.9
      })

      const roadMesh = new THREE.Mesh(geometry, material)
      roadMesh.position.set(road.x * scale, 0.1, road.z * scale)
      scene.add(roadMesh)

      // Add road label
      addLabel(road.name, road.x * scale, road.z * scale, 0xFFFFFF, scene)
    }

    function createSpecialArea(area, scene) {
      const scale = 2
      const geometry = new THREE.BoxGeometry(area.width * scale, 0.15, area.length * scale)
      const material = new THREE.MeshStandardMaterial({
        color: groupColors[area.type] || 0x90EE90,
        roughness: 0.7
      })

      const areaMesh = new THREE.Mesh(geometry, material)
      areaMesh.position.set(area.x * scale, 0.08, area.z * scale)
      scene.add(areaMesh)

      // Add label
      addLabel(area.label, area.x * scale, area.z * scale, 0x000000, scene)
    }

    function createPlot3D(plot, scene) {
      // Plot box - scale up by 2x for visibility
      const scale = 2
      const geometry = new THREE.BoxGeometry(plot.width * scale, 0.5, plot.length * scale)
      const material = new THREE.MeshStandardMaterial({
        color: groupColors[plot.group] || 0xD4A574,
        roughness: 0.6,
        metalness: 0.1
      })

      const plotMesh = new THREE.Mesh(geometry, material)
      plotMesh.position.set(plot.x * scale, 0.25, plot.z * scale)
      plotMesh.userData = plot

      // Add border/outline
      const edges = new THREE.EdgesGeometry(geometry)
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: 0x333333, linewidth: 2 })
      )
      plotMesh.add(line)

      scene.add(plotMesh)

      // Add plot label
      addLabel(plot.name, plot.x, plot.z, 0x000000, scene)
    }

    function addLabel(text, x, z, textColor, scene) {
      const canvas = document.createElement('canvas')
      canvas.width = 256
      canvas.height = 256

      const ctx = canvas.getContext('2d')

      // Background
      ctx.fillStyle = '#FFFFFF'
      ctx.fillRect(0, 0, 256, 256)

      // Border
      ctx.strokeStyle = '#333333'
      ctx.lineWidth = 3
      ctx.strokeRect(2, 2, 252, 252)

      // Text
      ctx.fillStyle = '#000000'
      ctx.font = 'bold 64px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, 128, 128)

      const texture = new THREE.CanvasTexture(canvas)
      const labelGeometry = new THREE.PlaneGeometry(
        Math.min(15, 20),
        Math.min(15, 20)
      )
      const labelMaterial = new THREE.MeshBasicMaterial({ map: texture })
      const label = new THREE.Mesh(labelGeometry, labelMaterial)

      // Position above plot
      label.position.set(x, 1, z)
      label.rotation.x = -Math.PI / 2

      scene.add(label)
    }

    // Mouse interaction
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    const onMouseClick = (event) => {
      const rect = renderer.domElement.getBoundingClientRect()
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(scene.children)

      for (let intersection of intersects) {
        if (intersection.object.userData && intersection.object.userData.name) {
          setSelectedPlot(intersection.object.userData)
          onPlotSelect?.(intersection.object.userData)
          break
        }
      }
    }

    renderer.domElement.addEventListener('click', onMouseClick)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
    const handleResize = () => {
      if (!containerRef.current) return
      const newWidth = containerRef.current.clientWidth
      const newHeight = containerRef.current.clientHeight
      const newAspectRatio = newWidth / newHeight

      camera.left = -100 * newAspectRatio
      camera.right = 100 * newAspectRatio
      camera.updateProjectionMatrix()

      renderer.setSize(newWidth, newHeight)
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
      renderer.domElement.removeEventListener('click', onMouseClick)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [layoutData, onPlotSelect])

  return (
    <div className="topdown-3d-layout">
      <div ref={containerRef} className="3d-canvas-topdown" />

      {/* Legend */}
      <div className="legend-topdown">
        <h4>Groups</h4>
        {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(group => (
          <div key={group} className="legend-item-topdown">
            <span className="color-box" style={{
              backgroundColor: '#D4A574'
            }}></span>
            <span>Group {group}</span>
          </div>
        ))}
      </div>

      {/* Info */}
      <div className="info-topdown">
        <p>🖱️ Click plots for details</p>
      </div>

      {/* Selected Plot Info */}
      {selectedPlot && (
        <div className="plot-info-topdown">
          <h3>{selectedPlot.name}</h3>
          <p>Group: {selectedPlot.group}</p>
          <p>Size: {selectedPlot.width}×{selectedPlot.length} ft</p>
          <p>Price: ₹{(selectedPlot.price / 100000).toFixed(1)}L</p>
          <p>Status: {selectedPlot.status}</p>
        </div>
      )}
    </div>
  )
}

export default TopDownPlot3DLayout
