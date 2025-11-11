import ProjectCard from './ProjectCard';
import './WorkSection.css';

const WorkSection = () => {
  const projects = [
    {
      title: "E-Commerce Platform",
      description: "Full-featured online store with admin dashboard and payment integration.",
      tags: ["React", "Node.js", "MongoDB"],
      url: "https://github.com",
      image: "https://i.imgur.com/8JQN5Zp.png"
    },
    {
      title: "Task Management App",
      description: "Collaborative task manager with real-time updates and team features.",
      tags: ["React", "Firebase", "Tailwind"],
      url: "https://github.com",
      image: "https://i.imgur.com/Xp8T6gN.png"
    },
    {
      title: "Weather Dashboard",
      description: "Beautiful weather app with location search and 7-day forecast.",
      tags: ["React", "API", "Charts"],
      url: "https://github.com",
      image: "https://i.imgur.com/9Qu6fN2.png"
    },
    {
      title: "Portfolio CMS",
      description: "Content management system for managing portfolio projects and blog posts.",
      tags: ["Next.js", "PostgreSQL", "Auth"],
      url: "https://github.com",
      image: "https://i.imgur.com/5YQZn4K.png"
    }
  ];

  return (
    <section id="work" className="work-section">
      <div className="container">
        <h2 className="section-title">Selected Work</h2>
        <p className="section-subtitle">Projects I'm proud of</p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div 
              key={index} 
              className="opacity-0 animate-slideUp" 
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorkSection;