import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import './Plot3DVisualization.css'

function Plot3DVisualization({ plots, onPlotSelect, selectedGroup, onGroupSelect }) {
  const containerRef = useRef(null)
  const sceneRef = useRef(null)
  const cameraRef = useRef(null)
  const rendererRef = useRef(null)
  const plotObjectsRef = useRef([])

  // Define colors for each group
  const groupColors = {
    'A': 0xffd700,
    'B': 0x87ceeb,
    'C': 0x90ee90,
    'D': 0xffa07a,
    'E': 0xdda0dd,
    'F': 0xf0e68c,
    'G': 0xffc0cb,
  }

  useEffect(() => {
    if (!containerRef.current) return

    // Scene setup
    const scene = new THREE.Scene()
    scene.background = new THREE.Color(0xf5f5f5)
    sceneRef.current = scene

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      containerRef.current.clientWidth / containerRef.current.clientHeight,
      0.1,
      1000
    )
    camera.position.set(20, 15, 20)
    camera.lookAt(0, 0, 0)
    cameraRef.current = camera

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setSize(containerRef.current.clientWidth, containerRef.current.clientHeight)
    renderer.shadowMap.enabled = true
    containerRef.current.appendChild(renderer.domElement)
    rendererRef.current = renderer

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6)
    scene.add(ambientLight)

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8)
    directionalLight.position.set(10, 20, 10)
    directionalLight.castShadow = true
    directionalLight.shadow.mapSize.width = 2048
    directionalLight.shadow.mapSize.height = 2048
    scene.add(directionalLight)

    // Ground plane
    const groundGeometry = new THREE.PlaneGeometry(100, 100)
    const groundMaterial = new THREE.MeshStandardMaterial({
      color: 0x90ee90,
      roughness: 0.8
    })
    const ground = new THREE.Mesh(groundGeometry, groundMaterial)
    ground.rotation.x = -Math.PI / 2
    ground.position.y = 0
    ground.receiveShadow = true
    scene.add(ground)

    // River representation
    const riverGeometry = new THREE.PlaneGeometry(30, 100)
    const riverMaterial = new THREE.MeshStandardMaterial({
      color: 0x4a90e2,
      roughness: 0.5
    })
    const river = new THREE.Mesh(riverGeometry, riverMaterial)
    river.rotation.x = -Math.PI / 2
    river.position.set(45, 0.01, 0)
    scene.add(river)

    // Create 3D plots
    plotObjectsRef.current = []

    if (plots && plots.length > 0) {
      plots.forEach((plot, index) => {
        const group = plot.group || 'A'
        const color = groupColors[group] || 0xcccccc

        // Plot geometry
        const plotWidth = plot.width || 2
        const plotLength = plot.length || 3
        const plotHeight = 2

        const geometry = new THREE.BoxGeometry(plotWidth, plotHeight, plotLength)
        const material = new THREE.MeshStandardMaterial({
          color: color,
          roughness: 0.7,
          metalness: 0.1
        })

        const plotMesh = new THREE.Mesh(geometry, material)
        plotMesh.castShadow = true
        plotMesh.receiveShadow = true

        // Position plots in grid based on index
        const posX = (index % 10) * 3 - 15
        const posZ = Math.floor(index / 10) * 3 - 15
        plotMesh.position.set(posX, plotHeight / 2, posZ)

        // Store metadata
        plotMesh.userData = {
          plotId: plot.id,
          plotName: plot.name,
          group: group,
          price: plot.price,
          size: plot.size,
          status: plot.status
        }

        scene.add(plotMesh)
        plotObjectsRef.current.push(plotMesh)

        // Add text label
        const canvas = document.createElement('canvas')
        canvas.width = 256
        canvas.height = 256
        const ctx = canvas.getContext('2d')
        ctx.fillStyle = '#000'
        ctx.font = '48px Arial'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText(plot.name || `${group}${index}`, 128, 128)

        const texture = new THREE.CanvasTexture(canvas)
        const labelGeometry = new THREE.PlaneGeometry(plotWidth * 0.8, 1)
        const labelMaterial = new THREE.MeshBasicMaterial({ map: texture })
        const label = new THREE.Mesh(labelGeometry, labelMaterial)
        label.position.set(posX, plotHeight + 0.5, posZ)
        scene.add(label)
      })
    }

    // Mouse interaction
    const raycaster = new THREE.Raycaster()
    const mouse = new THREE.Vector2()

    const onMouseClick = (event) => {
      mouse.x = (event.clientX / window.innerWidth) * 2 - 1
      mouse.y = -(event.clientY / window.innerHeight) * 2 + 1

      raycaster.setFromCamera(mouse, camera)
      const intersects = raycaster.intersectObjects(plotObjectsRef.current)

      if (intersects.length > 0) {
        const selectedPlot = intersects[0].object.userData
        onPlotSelect(selectedPlot)
      }
    }

    renderer.domElement.addEventListener('click', onMouseClick)

    // Animation loop
    const animate = () => {
      requestAnimationFrame(animate)
      renderer.render(scene, camera)
    }
    animate()

    // Handle window resize
    const handleResize = () => {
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
      containerRef.current?.removeChild(renderer.domElement)
    }
  }, [plots, onPlotSelect])

  // Filter plots by group
  useEffect(() => {
    if (!plotObjectsRef.current) return

    plotObjectsRef.current.forEach((plot) => {
      const isVisible = !selectedGroup || plot.userData.group === selectedGroup
      plot.visible = isVisible
    })
  }, [selectedGroup])

  return (
    <div className="plot-3d-container">
      <div ref={containerRef} className="plot-3d-canvas" />

      <div className="group-filter-panel">
        <h3>Filter by Group</h3>
        <div className="group-buttons">
          <button
            className={`group-btn ${!selectedGroup ? 'active' : ''}`}
            onClick={() => onGroupSelect(null)}
          >
            All
          </button>
          {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map((group) => (
            <button
              key={group}
              className={`group-btn ${selectedGroup === group ? 'active' : ''}`}
              onClick={() => onGroupSelect(group)}
              style={{
                backgroundColor: `#${groupColors[group].toString(16).padStart(6, '0')}`,
                color: ['A', 'F'].includes(group) ? '#000' : '#fff'
              }}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      <div className="plot-info-hint">
        <p>Click on any plot to view details</p>
      </div>
    </div>
  )
}

export default Plot3DVisualization
