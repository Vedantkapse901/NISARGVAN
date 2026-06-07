import React, { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navbar.css'

function Navbar() {
  const location = useLocation()
  const [activeMenu, setActiveMenu] = useState(null)

  const isActive = (path) => location.pathname === path ? 'active' : ''

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🏢 NISARGAVAN
        </Link>

        <ul className="navbar-links">
          <li>
            <Link to="/" className={`nav-link ${isActive('/')}`}>
              Home
            </Link>
          </li>
          <li className="dropdown">
            <span className="nav-link dropdown-trigger">Projects</span>
            <ul className="dropdown-menu">
              <li><Link to="/project/nisargavan">NISARGAVAN</Link></li>
              <li><Link to="/projects">All Projects</Link></li>
            </ul>
          </li>
          <li>
            <Link to="/projects" className={`nav-link ${isActive('/projects')}`}>
              Browse Plots
            </Link>
          </li>
          <li><a href="#contact" className="nav-link">Contact</a></li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
