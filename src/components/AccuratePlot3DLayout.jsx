import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './AccuratePlot3DLayout.css'

function AccuratePlot3DLayout({ layoutData, onPlotSelect }) {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const rendererRef = useRef(null)
  const [selectedPlot, setSelectedPlot] = useState(null)
  const [cameraMode, setCameraMode] = useState('perspective') // perspective or topdown

  // Group colors matching your layout
  const groupColors = {
    'A': 0xD4A574,  // Brown/tan for plots
    'B': 0xD4A574,
    'C': 0xD4A574,
    'Road': 0x333333, // Dark for roads
    'Park': 0x90EE90, // Green for park
    'Water': 0x4A90E2  // Blue for water
  }

  useEffect(() => {
    if (!containerRef.current) return

    // Scene Setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0x90EE90) // Green background like image
    sceneRef.current = scene

    // Camera - Can switch between perspectives
    const camera = new THREE.PerspectiveCamera(
      60,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      2000
    )
    camera.position.set(80, 60, 80)
    camera.lookAt(0, 0, 0)

    // Renderer
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(100, 100, 100)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 4096
    directionalLight.shadow.mapSize.height = 4096
    scene.add(directionalLight)

    // Ground (green space)
    const groundGeometry = new THREE.PlaneGeometry(300, 300)
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x90EE90,
      roughness: 0.7
    })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.receiveShadow = true
    scene.add(ground)

    // Create plots from layout data
    if (layoutData && layoutData.plots) {
      layoutData.plots.forEach(plot => {
        createPlot3D(plot, scene)
      })
    }

    // Create roads
    if (layoutData && layoutData.roads) {
      layoutData.roads.forEach(road => {
        createRoad(road, scene)
      })
    }

    // Create special areas (park, water, etc.)
    if (layoutData && layoutData.specialAreas) {
      layoutData.specialAreas.forEach(area => {
        createSpecialArea(area, scene)
      })
    }

    function createPlot3D(plot, scene) {
      // Plot box with dimensions
      const geometry = new THREE.BoxGeometry(plot.width, 2, plot.length)
      const material = new THREE.MeshStandardMaterial({
        color: groupColors[plot.group] || 0xD4A574,
        roughness: 0.6,
        metalness: 0.2
      })

      const plotMesh = new THREE.Mesh(geometry, material)
      plotMesh.position.set(plot.x, 1, plot.z)
      plotMesh.castShadow = true
      plotMesh.receiveShadow = true
      plotMesh.userData = plot

      // Add border
      const edges = new THREE.EdgesGeometry(geometry)
      const line = new THREE.LineSegments(
        edges,
        new THREE.LineBasicMaterial({ color: 0x333333, linewidth: 2 })
      )
      plotMesh.add(line)

      // Add label
      addPlotLabel(plot.name, plot.x, 3, plot.z, scene)

      scene.add(plotMesh)

      // Click detection
      plotMesh.onClick = () => {
        setSelectedPlot(plot)
        onPlotSelect?.(plot)
      }
    }

    function createRoad(road, scene) {
      const geometry = new THREE.PlaneGeometry(road.width, road.length)
      const material = new THREE.MeshStandardMaterial({
        color: groupColors['Road'],
        roughness: 0.9
      })

      const roadMesh = new THREE.Mesh(geometry, material)
      roadMesh.rotation.x = -Math.PI / 2
      roadMesh.position.set(road.x, 0.01, road.z)
      roadMesh.receiveShadow = true

      // Add road markings
      const markingsCanvas = document.createElement('canvas')
      markingsCanvas.width = 512
      markingsCanvas.height = 512
      const ctx = markingsCanvas.getContext('2d')

      // Draw dashed lines
      ctx.strokeStyle = '#FFFF00'
      ctx.lineWidth = 4
      ctx.setLineDash([20, 20])
      ctx.beginPath()
      ctx.moveTo(256, 0)
      ctx.lineTo(256, 512)
      ctx.stroke()

      const markingsTexture = new THREE.CanvasTexture(markingsCanvas)
      material.map = markingsTexture

      scene.add(roadMesh)
    }

    function createSpecialArea(area, scene) {
      const geometry = new THREE.PlaneGeometry(area.width, area.length)
      const material = new THREE.MeshStandardMaterial({
        color: groupColors[area.type] || 0x90EE90,
        roughness: 0.7
      })

      const areaMesh = new THREE.Mesh(geometry, material)
      areaMesh.rotation.x = -Math.PI / 2
      areaMesh.position.set(area.x, 0.05, area.z)
      areaMesh.receiveShadow = true

      // Add label
      addPlotLabel(area.label, area.x, 2, area.z, scene)

      scene.add(areaMesh)
    }

    function addPlotLabel(text, x, y, z, scene) {
      const canvas = document.createElement('canvas')
      canvas.width = 256
      canvas.height = 128

      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#000000'
      ctx.fillRect(0, 0, 256, 128)
      ctx.fillStyle = '#FFFFFF'
      ctx.font = 'bold 48px Arial'
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'
      ctx.fillText(text, 128, 64)

      const texture = new THREE.CanvasTexture(canvas)
      const geometry = new THREE.PlaneGeometry(3, 1.5)
      const material = new THREE.MeshBasicMaterial({ map: texture })
      const label = new THREE.Mesh(geometry, material)
      label.position.set(x, y, z)
      label.rotation.x = -Math.PI / 2
      scene.add(label)
    }

    // Mouse interaction
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    const onMouseClick = (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(scene.children)

      for (let intersection of intersects) {
        if (intersection.object.userData.name) {
          setSelectedPlot(intersection.object.userData)
          onPlotSelect?.(intersection.object.userData)
          break
        }
      }
    }

    renderer.domElement.addEventListener('click', onMouseClick)

    // Camera controls
    let isDragging = false
    let previousMousePosition = { x: 0, y: 0 }

    const onMouseDown = (e) => {
      isDragging = true
      previousMousePosition = { x: e.clientX, y: e.clientY }
    }

    const onMouseMove = (e) => {
      if (isDragging) {
        const deltaX = e.clientX - previousMousePosition.x
        const deltaY = e.clientY - previousMousePosition.y

        // Rotate camera around scene
        const distance = camera.position.length()
        const theta = Math.atan2(camera.position.z, camera.position.x) + deltaX * 0.01
        const phi = Math.acos(camera.position.y / distance) + deltaY * 0.01

        camera.position.x = distance * Math.sin(phi) * Math.cos(theta)
        camera.position.y = distance * Math.cos(phi)
        camera.position.z = distance * Math.sin(phi) * Math.sin(theta)
        camera.lookAt(0, 0, 0)
      }

      previousMousePosition = { x: e.clientX, y: e.clientY }
    }

    const onMouseUp = () => {
      isDragging = false
    }

    renderer.domElement.addEventListener('mousedown', onMouseDown)
    renderer.domElement.addEventListener('mousemove', onMouseMove)
    renderer.domElement.addEventListener('mouseup', onMouseUp)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      renderer.render(scene, camera)
    }
    animate()

    // Handle resize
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
      renderer.domElement.removeEventListener('click', onMouseClick)
      renderer.domElement.removeEventListener('mousedown', onMouseDown)
      renderer.domElement.removeEventListener('mousemove', onMouseMove)
      renderer.domElement.removeEventListener('mouseup', onMouseUp)
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [layoutData, onPlotSelect])

  return (
    <div className="accurate-3d-layout">
      <div ref={containerRef} className="3d-canvas-container" />

      <div className="controls-panel">
        <button onClick={() => setCameraMode('perspective')}>
          🎥 Perspective View
        </button>
        <button onClick={() => setCameraMode('topdown')}>
          🗺️ Top-Down View
        </button>
      </div>

      {selectedPlot && (
        <div className="plot-info-panel">
          <h3>{selectedPlot.name}</h3>
          <p>Group: {selectedPlot.group}</p>
          <p>Size: {selectedPlot.width}×{selectedPlot.length} ft</p>
          <p>Position: ({selectedPlot.x.toFixed(1)}, {selectedPlot.z.toFixed(1)})</p>
        </div>
      )}
    </div>
  )
}

export default AccuratePlot3DLayout
