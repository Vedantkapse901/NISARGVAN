import React, { useState, useEffect } from 'react'
import FencingToggle from '../components/FencingToggle'
import ImageUploadConverter from '../components/ImageUploadConverter'
import './SuperAdminPanel.css'

function SuperAdminPanel() {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [adminPassword, setAdminPassword] = useState('')
  const [plots, setPlots] = useState([])
  const [loading, setLoading] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const [filterGroup, setFilterGroup] = useState('All')
  const [activeTab, setActiveTab] = useState('plots') // plots, upload, settings
  const [message, setMessage] = useState('')

  // Simple password authentication (use proper auth in production)
  const handleLogin = (e) => {
    e.preventDefault()
    // Replace with your actual password
    if (adminPassword === 'NISARGAVAN@Admin123') {
      setIsAuthenticated(true)
      setMessage('✅ Logged in successfully')
      setTimeout(() => setMessage(''), 3000)
    } else {
      setMessage('❌ Invalid password')
      setTimeout(() => setMessage(''), 3000)
    }
  }

  const handleLogout = () => {
    setIsAuthenticated(false)
    setAdminPassword('')
    setMessage('✅ Logged out')
    setTimeout(() => setMessage(''), 3000)
  }

  // Fetch plots
  useEffect(() => {
    if (isAuthenticated) {
      fetchPlots()
    }
  }, [isAuthenticated])

  const fetchPlots = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/plots')
      if (response.ok) {
        const data = await response.json()
        setPlots(data)
      }
    } catch (error) {
      console.error('Error fetching plots:', error)
      setMessage('❌ Error loading plots')
    } finally {
      setLoading(false)
    }
  }

  const handleFencingToggle = (plotId, fenced) => {
    setPlots(plots.map(plot =>
      plot.id === plotId ? { ...plot, fenced } : plot
    ))
    setMessage(`✅ Plot ${plotId} fencing updated`)
    setTimeout(() => setMessage(''), 3000)
  }

  // Filter plots
  const filteredPlots = plots.filter(plot => {
    const matchesSearch = plot.name.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesGroup = filterGroup === 'All' || plot.group === filterGroup
    return matchesSearch && matchesGroup
  })

  // Login UI
  if (!isAuthenticated) {
    return (
      <div className="superadmin-login">
        <div className="login-container">
          <div className="login-card">
            <h1>🔐 Super Admin Panel</h1>
            <p>NISARGAVAN Management System</p>

            <form onSubmit={handleLogin}>
              <div className="form-group">
                <label>Admin Password</label>
                <input
                  type="password"
                  placeholder="Enter admin password"
                  value={adminPassword}
                  onChange={(e) => setAdminPassword(e.target.value)}
                  required
                />
              </div>

              <button type="submit" className="btn-login">
                Login
              </button>
            </form>

            {message && <div className="message">{message}</div>}

            <div className="login-info">
              <p>📧 Contact admin for access credentials</p>
            </div>
          </div>
        </div>
      </div>
    )
  }

  // Admin Panel UI
  return (
    <div className="superadmin-panel">
      {/* Header */}
      <div className="admin-header">
        <div className="header-left">
          <h1>🔐 Super Admin Panel</h1>
          <p>NISARGAVAN Project Management</p>
        </div>
        <button className="btn-logout" onClick={handleLogout}>
          Logout
        </button>
      </div>

      {/* Message Alert */}
      {message && <div className="alert">{message}</div>}

      {/* Tabs */}
      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === 'plots' ? 'active' : ''}`}
          onClick={() => setActiveTab('plots')}
        >
          📊 Plot Management
        </button>
        <button
          className={`tab-btn ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          📤 Image to 3D Convert
        </button>
        <button
          className={`tab-btn ${activeTab === 'settings' ? 'active' : ''}`}
          onClick={() => setActiveTab('settings')}
        >
          ⚙️ Settings
        </button>
      </div>

      {/* Tab Content */}
      <div className="admin-content">
        {/* Plot Management Tab */}
        {activeTab === 'plots' && (
          <div className="tab-content">
            <h2>📋 Plot Management</h2>

            {/* Filters */}
            <div className="filters-section">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search by plot name (A1, B15, G22...)"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>

              <div className="group-filters">
                <button
                  className={`filter-btn ${filterGroup === 'All' ? 'active' : ''}`}
                  onClick={() => setFilterGroup('All')}
                >
                  All Groups
                </button>
                {['A', 'B', 'C', 'D', 'E', 'F', 'G'].map(group => (
                  <button
                    key={group}
                    className={`filter-btn ${filterGroup === group ? 'active' : ''}`}
                    onClick={() => setFilterGroup(group)}
                  >
                    Group {group}
                  </button>
                ))}
              </div>
            </div>

            {/* Plot Stats */}
            <div className="plot-stats">
              <div className="stat-box">
                <h3>Total Plots</h3>
                <p>{plots.length}</p>
              </div>
              <div className="stat-box">
                <h3>Fenced</h3>
                <p>{plots.filter(p => p.fenced).length}</p>
              </div>
              <div className="stat-box">
                <h3>Not Fenced</h3>
                <p>{plots.filter(p => !p.fenced).length}</p>
              </div>
              <div className="stat-box">
                <h3>Results</h3>
                <p>{filteredPlots.length}</p>
              </div>
            </div>

            {/* Plots Table */}
            <div className="plots-table-container">
              {loading ? (
                <p>Loading plots...</p>
              ) : filteredPlots.length > 0 ? (
                <table className="plots-table">
                  <thead>
                    <tr>
                      <th>Plot</th>
                      <th>Group</th>
                      <th>Size</th>
                      <th>Price</th>
                      <th>Status</th>
                      <th>Fencing</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredPlots.map(plot => (
                      <tr key={plot.id}>
                        <td className="plot-name">{plot.name}</td>
                        <td className={`group-cell group-${plot.group}`}>
                          {plot.group}
                        </td>
                        <td>{plot.size}</td>
                        <td className="price">₹{(plot.price / 100000).toFixed(1)}L</td>
                        <td>
                          <span className={`status ${plot.status?.toLowerCase()}`}>
                            {plot.status}
                          </span>
                        </td>
                        <td>
                          <FencingToggle
                            plot={plot}
                            onToggleFencing={handleFencingToggle}
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              ) : (
                <p className="no-results">No plots found</p>
              )}
            </div>
          </div>
        )}

        {/* Image Upload Tab */}
        {activeTab === 'upload' && (
          <div className="tab-content">
            <h2>📤 Convert 2D Layout to 3D</h2>
            <p className="tab-description">
              Upload your 2D plot layout image and it will be automatically converted to 3D plot data
            </p>
            <ImageUploadConverter onSuccess={() => {
              setMessage('✅ Image processed successfully!')
              fetchPlots()
            }} />
          </div>
        )}

        {/* Settings Tab */}
        {activeTab === 'settings' && (
          <div className="tab-content">
            <h2>⚙️ System Settings</h2>

            <div className="settings-section">
              <h3>Project Information</h3>
              <div className="setting-item">
                <label>Project Name</label>
                <p>NISARGAVAN</p>
              </div>
              <div className="setting-item">
                <label>Location</label>
                <p>Sangam, Taluka-Murbad, Dist. Thane</p>
              </div>
              <div className="setting-item">
                <label>Total Plots</label>
                <p>{plots.length}</p>
              </div>
              <div className="setting-item">
                <label>Nearby Feature</label>
                <p>Kalu River</p>
              </div>
            </div>

            <div className="settings-section">
              <h3>Quick Actions</h3>
              <button className="btn-action" onClick={() => {
                alert('Generate report functionality')
              }}>
                📊 Generate Report
              </button>
              <button className="btn-action" onClick={() => {
                alert('Export data functionality')
              }}>
                📥 Export Data
              </button>
              <button className="btn-action btn-danger" onClick={() => {
                if (window.confirm('Are you sure? This action cannot be undone.')) {
                  alert('Clear cache functionality')
                }
              }}>
                🗑️ Clear Cache
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default SuperAdminPanel
