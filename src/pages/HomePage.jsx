import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { dbHelpers } from '../utils/supabaseClient'
import './HomePage.css'

function HomePage() {
  const [projects, setProjects] = useState([])
  const [nearbyLocations, setNearbyLocations] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch projects
        const { data: projectsData } = await dbHelpers.getProjects()
        setProjects(projectsData || [])

        // Fetch nearby locations for the first project (NISARGAVAN)
        if (projectsData && projectsData.length > 0) {
          const { data: locationsData } = await dbHelpers.getNearbyLocations(projectsData[0].id)
          setNearbyLocations(locationsData || [])
        }
      } catch (error) {
        console.error('Error fetching data:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  if (loading) {
    return <main className="home-page"><p>Loading...</p></main>
  }

  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to NISARGAVAN</h1>
          <p>Discover Your Dream Property in Nature's Embrace</p>
          <p className="hero-subtitle">
            Located near the serene Kalu River in Sangam, Taluka-Murbad, Dist. Thane
          </p>
          <Link to="/project/nisargavan" className="btn btn-large">
            Explore Plots
          </Link>
        </div>
      </section>

      {/* About NISARGAVAN */}
      <section className="about-section">
        <div className="container">
          <h2>About NISARGAVAN</h2>
          <div className="about-grid">
            <div className="about-card">
              <h3>📍 Prime Location</h3>
              <p>
                Situated in the picturesque Sangam village with easy access to major cities.
                The proximity to Kalu River adds to the natural beauty of the area.
              </p>
            </div>
            <div className="about-card">
              <h3>🏡 Varied Plots</h3>
              <p>
                Choose from plots in different groups (A through G) with varied sizes and
                configurations to suit your needs and budget.
              </p>
            </div>
            <div className="about-card">
              <h3>🌿 Nature-Friendly</h3>
              <p>
                Surrounded by lush greenery and natural landscapes. Build your dream home in
                harmony with nature.
              </p>
            </div>
            <div className="about-card">
              <h3>✨ Modern Amenities</h3>
              <p>
                Well-planned infrastructure with all modern amenities and facilities for a
                comfortable living experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      {projects.length > 0 && (
        <section className="projects-showcase">
          <div className="container">
            <h2>Our Projects</h2>
            <div className="projects-grid">
              {projects.map((project) => (
                <div key={project.id} className="project-card">
                  <div className="project-image">
                    <div className="image-placeholder">{project.name}</div>
                  </div>
                  <div className="project-info">
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="project-stats">
                      <div className="stat">
                        <span className="stat-value">{project.total_plots || 'N/A'}</span>
                        <span className="stat-label">Total Plots</span>
                      </div>
                      <div className="stat">
                        <span className="stat-value">7</span>
                        <span className="stat-label">Groups</span>
                      </div>
                    </div>
                    <Link to={`/project/${project.id}`} className="btn btn-primary">
                      View Plots
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Nearby Locations */}
      {nearbyLocations.length > 0 && (
        <section className="locations-section">
          <div className="container">
            <h2>Nearby Locations & Amenities</h2>
            <div className="locations-grid">
              {nearbyLocations.map((location) => (
                <div key={location.id} className="location-card">
                  <h3>{location.name}</h3>
                  <p className="location-type">{location.type}</p>
                  <p className="location-distance">📍 {location.distance || 'Nearby'}</p>
                  {location.description && <p className="location-desc">{location.description}</p>}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Find Your Perfect Plot?</h2>
          <p>Browse our 3D visualization and find the plot that matches your dreams</p>
          <Link to="/project/nisargavan" className="btn btn-large btn-green">
            Start Exploring Now
          </Link>
        </div>
      </section>
    </main>
  )
}

export default HomePage
