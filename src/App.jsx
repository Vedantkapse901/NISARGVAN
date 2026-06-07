import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import ProjectsPage from './pages/ProjectsPage'
import PlotVisualization from './pages/PlotVisualization'
import SuperAdminPanel from './pages/SuperAdminPanel'
import Footer from './components/Footer'
import './App.css'

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/project/:projectId" element={<PlotVisualization />} />
          <Route path="/admin" element={<SuperAdminPanel />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  )
}

export default App
