import { useState } from 'react';
import { ExternalLink } from '@/components/icons';

const ProjectCard = ({ title, description, tags, url, image }) => {
  const [isHovered, setIsHovered] = useState(false);

  const handleClick = () => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div 
      className={`project-card ${url ? 'clickable' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleClick}
      style={{ cursor: url ? 'pointer' : 'default' }}
    >
      <div className={`project-image ${isHovered ? 'hovered' : ''}`}>
        {image ? (
          <>
            <img 
              src={image} 
              alt={title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
            <div className="project-overlay">
              {url && <ExternalLink size={40} />}
            </div>
          </>
        ) : (
          <div className="project-overlay">
            {url && <ExternalLink size={40} />}
          </div>
        )}
      </div>
      
      <h3 className="project-title">{title}</h3>
      <p className="project-description">{description}</p>
      
      <div className="project-tags">
        {tags && tags.map((tag, index) => (
          <span key={index} className="project-tag">{tag}</span>
        ))}
      </div>
    </div>
  );
};

export default ProjectCard;