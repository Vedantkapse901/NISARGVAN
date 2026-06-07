import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { dbHelpers } from '../utils/supabaseClient'
import './ProjectsPage.css'

function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const { data } = await dbHelpers.getProjects()
        setProjects(data || [])
      } catch (error) {
        console.error('Error fetching projects:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchProjects()
  }, [])

  if (loading) {
    return <main className="projects-page"><p>Loading...</p></main>
  }

  return (
    <main className="projects-page">
      <div className="page-header">
        <h1>Our Projects</h1>
        <p>Explore all our premium property projects</p>
      </div>

      <section className="projects-section">
        <div className="container">
          <div className="projects-grid">
            {projects.length > 0 ? (
              projects.map((project) => (
                <div key={project.id} className="project-card-large">
                  <div className="project-image">
                    <div className="image-placeholder">{project.name}</div>
                  </div>

                  <div className="project-content">
                    <h2>{project.name}</h2>
                    <p className="project-desc">{project.description}</p>

                    <div className="project-details">
                      <div className="detail">
                        <span className="label">Location</span>
                        <span className="value">{project.location || 'N/A'}</span>
                      </div>
                      <div className="detail">
                        <span className="label">Total Plots</span>
                        <span className="value">{project.total_plots || 'N/A'}</span>
                      </div>
                      <div className="detail">
                        <span className="label">Status</span>
                        <span className="value">{project.status || 'Active'}</span>
                      </div>
                    </div>

                    <Link to={`/project/${project.id}`} className="btn btn-primary">
                      View 3D Layout
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <p className="no-projects">No projects available at the moment.</p>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}

export default ProjectsPage
