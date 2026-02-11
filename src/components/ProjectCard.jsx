/**
 * ProjectCard — reusable project thumbnail card.
 */
import { Link } from 'react-router-dom'
import './ProjectCard.css'

export default function ProjectCard({ project }) {
  // Fallback image if none provided
  const coverImage = project.images?.[0] || '/placeholder-project.jpg'

  return (
    <Link to={`/projects/${project._id || project.id}`} className="project-card">
      <div className="project-card__image-wrap">
        <img
          src={coverImage}
          alt={project.title}
          className="project-card__image"
          loading="lazy"
        />
        <div className="project-card__overlay" />
      </div>
      <div className="project-card__info">
        <span className="project-card__category">{project.category}</span>
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-card__location">{project.location}</p>
      </div>
    </Link>
  )
}
