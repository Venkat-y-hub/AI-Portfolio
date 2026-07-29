import React from "react";
import { Link } from "react-router-dom";
import { FaGithub, FaExternalLinkAlt, FaInfoCircle } from "react-icons/fa";
import "./ProjectCard.css";

const ProjectCard = ({ project }) => {
  const { id, title, shortDescription, imageUrl, technologies, githubUrl, liveUrl } = project;

  return (
    <div className="project-card glass-card">
      <div className="project-card-image">
        <img src={imageUrl} alt={title} loading="lazy" />
        <div className="project-card-overlay">
          <div className="project-overlay-links">
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" title="GitHub Repository">
                <FaGithub />
              </a>
            )}
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" title="Live Demo">
                <FaExternalLinkAlt />
              </a>
            )}
            <Link to={`/projects/${id}`} title="Project Details">
              <FaInfoCircle />
            </Link>
          </div>
        </div>
      </div>

      <div className="project-card-content">
        <h3 className="project-card-title">{title}</h3>
        <p className="project-card-description">{shortDescription}</p>
        
        <div className="project-card-tech">
          {technologies.slice(0, 4).map((tech, index) => (
            <span key={index} className="tech-chip">{tech}</span>
          ))}
          {technologies.length > 4 && (
            <span className="tech-chip tech-chip-more">+{technologies.length - 4} more</span>
          )}
        </div>

        <div className="project-card-actions">
          <Link to={`/projects/${id}`} className="btn-detail-link">
            Details
          </Link>
          <div className="action-icons-only">
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className="action-icon-btn" aria-label="GitHub">
                <FaGithub />
              </a>
            )}
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className="action-icon-btn" aria-label="Live Demo">
                <FaExternalLinkAlt />
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
