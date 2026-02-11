/**
 * Project Detail Page — full project view with image gallery.
 */
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProject } from '../api'
import './ProjectDetail.css'

export default function ProjectDetail() {
  const { id } = useParams()
  const [project, setProject] = useState(null)
  const [selectedImage, setSelectedImage] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    getProject(id)
      .then((res) => {
        setProject(res.data?.project || res.data)
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false))
  }, [id])

  if (loading) {
    return (
      <div className="detail-loading page-enter">
        <p>Loading project…</p>
      </div>
    )
  }

  if (error || !project) {
    return (
      <div className="detail-error page-enter">
        <h2>Project not found</h2>
        <p>The project you're looking for doesn't exist or has been removed.</p>
        <Link to="/projects" className="btn btn-outline">
          Back to Projects
        </Link>
      </div>
    )
  }

  const images = project.images || []

  return (
    <div className="project-detail page-enter">
      {/* Hero image */}
      <header className="detail__hero">
        {images.length > 0 && (
          <img
            src={images[selectedImage]}
            alt={project.title}
            className="detail__hero-img"
          />
        )}
        <div className="detail__hero-overlay" />
        <div className="detail__hero-content container">
          <Link to="/projects" className="detail__back">
            ← All Projects
          </Link>
          <span className="detail__category">{project.category}</span>
          <h1 className="detail__title">{project.title}</h1>
          <p className="detail__location">{project.location}</p>
        </div>
      </header>

      {/* Content */}
      <section className="section">
        <div className="container">
          <div className="detail__grid">
            {/* Left: gallery */}
            <div className="detail__gallery">
              {images.length > 0 && (
                <>
                  <div className="detail__main-image">
                    <img
                      src={images[selectedImage]}
                      alt={`${project.title} — view ${selectedImage + 1}`}
                    />
                  </div>
                  {images.length > 1 && (
                    <div className="detail__thumbnails">
                      {images.map((img, idx) => (
                        <button
                          key={idx}
                          className={`detail__thumb ${idx === selectedImage ? 'detail__thumb--active' : ''}`}
                          onClick={() => setSelectedImage(idx)}
                        >
                          <img src={img} alt={`Thumbnail ${idx + 1}`} />
                        </button>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Right: info */}
            <div className="detail__info">
              <div className="detail__info-block">
                <h3>About This Project</h3>
                <div className="gold-line" />
                <p>{project.description}</p>
              </div>

              {/* Meta details */}
              <div className="detail__meta">
                {project.location && (
                  <div className="detail__meta-item">
                    <span className="detail__meta-label">Location</span>
                    <span className="detail__meta-value">{project.location}</span>
                  </div>
                )}
                {project.category && (
                  <div className="detail__meta-item">
                    <span className="detail__meta-label">Category</span>
                    <span className="detail__meta-value">{project.category}</span>
                  </div>
                )}
                {project.direction && (
                  <div className="detail__meta-item">
                    <span className="detail__meta-label">Direction / Vastu</span>
                    <span className="detail__meta-value">{project.direction}</span>
                  </div>
                )}
                {project.vastu && (
                  <div className="detail__meta-item">
                    <span className="detail__meta-label">Vastu Details</span>
                    <span className="detail__meta-value">{project.vastu}</span>
                  </div>
                )}
              </div>

              {/* Tags */}
              {project.tags && project.tags.length > 0 && (
                <div className="detail__tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="detail__tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
