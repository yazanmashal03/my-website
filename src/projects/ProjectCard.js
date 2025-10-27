import React from 'react';
import '../projects/ProjectCard.css';

function ProjectCard({ title, description, imageUrl, tags, backgroundColor, link }) {
  return (
    <div className="project-item">
      <div className="project-item-content">
        <img src={imageUrl} alt={title} className="project-image" />
        <div className="project-item-text">
          <h2>{title}</h2>
          {description && <p className="project-description">{description}</p>}
          <div className="tags">
            {tags.map((tag, index) => (
              <span key={index} className="tag">{tag}</span>
            ))}
          </div>
          <div className="project-links">
            <a href={link} target="_blank" rel="noopener noreferrer">View Project</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
