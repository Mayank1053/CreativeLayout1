/**
 * Projects Page — grid of all projects with category filter.
 */
import { useState, useEffect } from 'react'
import { getProjects } from '../api'
import ProjectCard from '../components/ProjectCard'
import './Projects.css'

const CATEGORIES = ['All', 'Residential', 'Commercial', 'Interior', 'Renovation']

export default function Projects() {
  const [projects, setProjects] = useState([])
  const [activeCategory, setActiveCategory] = useState('All')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProjects()
      .then((res) => {
        setProjects(res.data?.projects || res.data || [])
      })
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const filtered =
    activeCategory === 'All'
      ? projects
      : projects.filter(
          (p) => p.category?.toLowerCase() === activeCategory.toLowerCase()
        )

  return (
    <div className="projects-page page-enter">
      {/* Page header */}
      <header className="projects-page__header">
        <div className="container">
          <span className="section-label">Portfolio</span>
          <h1>Our Projects</h1>
          <p className="projects-page__subtitle">
            A curated selection of residential, commercial, and bespoke
            architectural works.
          </p>
        </div>
      </header>

      {/* Filters + grid */}
      <section className="section">
        <div className="container">
          {/* Category pills */}
          <div className="projects-page__filters">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${activeCategory === cat ? 'filter-pill--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {loading ? (
            <div className="projects-page__loading">
              <p>Loading projects…</p>
            </div>
          ) : filtered.length > 0 ? (
            <div className="projects-page__grid">
              {filtered.map((project) => (
                <ProjectCard
                  key={project._id || project.id}
                  project={project}
                />
              ))}
            </div>
          ) : (
            <div className="projects-page__empty">
              <p>No projects found in this category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
