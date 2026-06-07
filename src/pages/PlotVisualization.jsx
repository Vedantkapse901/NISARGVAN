import React, { useState } from 'react'
import TopDownPlot3DLayout from '../components/TopDownPlot3DLayout'
import PlotDetails from '../components/PlotDetails'
import { NISARGAVAN_LAYOUT } from '../utils/layoutDataConverter'
import './PlotVisualization.css'

function PlotVisualization() {
  const [selectedPlot, setSelectedPlot] = useState(null)
  const layoutData = NISARGAVAN_LAYOUT
  const plots = layoutData.plots

  const totalPlots = plots.length
  const availablePlots = plots.filter(p => p.status === 'Available').length
  const reservedPlots = plots.filter(p => p.status === 'Reserved').length
  const soldPlots = plots.filter(p => p.status === 'Sold').length

  return (
    <main className="plot-visualization-page">
      <div className="page-header">
        <h1>🏡 NISARGAVAN</h1>
        <p>Premium Residential Plots • Kalu River Valley • Sangam, Murbad</p>
      </div>

      <div className="visualization-container">
        <TopDownPlot3DLayout
          layoutData={layoutData}
          onPlotSelect={setSelectedPlot}
        />
      </div>

      <div className="plot-stats">
        <div className="stat-card">
          <h3>📊 Total Plots</h3>
          <p className="stat-number">{totalPlots}</p>
          <p className="stat-subtitle">Available for investment</p>
        </div>
        <div className="stat-card">
          <h3>✨ Available Now</h3>
          <p className="stat-number">{availablePlots}</p>
          <p className="stat-subtitle">Ready to book</p>
        </div>
        <div className="stat-card">
          <h3>⏳ Reserved</h3>
          <p className="stat-number">{reservedPlots}</p>
          <p className="stat-subtitle">Under consideration</p>
        </div>
        <div className="stat-card">
          <h3>✅ Sold</h3>
          <p className="stat-number">{soldPlots}</p>
          <p className="stat-subtitle">Successfully sold</p>
        </div>
      </div>

      {selectedPlot && (
        <PlotDetails plot={selectedPlot} onClose={() => setSelectedPlot(null)} />
      )}
    </main>
  )
}

export default PlotVisualization
