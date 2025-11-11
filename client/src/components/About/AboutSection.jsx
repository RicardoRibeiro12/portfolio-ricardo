import './AboutSection.css';

const AboutSection = () => {
  const skills = [
    'React', 
    'JavaScript', 
    'CSS3',
    'HTML5',
    'TypeScript', 
    'Responsive Design',
    'Git', 
    'REST APIs'
  ];

  return (
    <section id="about" className="about-section">
      <div className="about-gradient" />
      
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <p className="about-text">
            I'm a passionate Front-End Developer currently working at Namecheap with 2 years of experience building modern web applications. I specialize in React and CSS, creating seamless and responsive user experiences with clean, maintainable code.
          </p>
          <p className="about-text">
            When I'm not coding, you can find me enjoying digital sports games like FIFA, Football Manager, and Cycling Manager. I believe the strategic thinking from these games helps me approach problem-solving in development with a fresh perspective.
          </p>
        </div>
        
        <div className="skills-section">
          <h3 className="skills-title">Skills</h3>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <span key={index} className="skill-badge">{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;