import { ArrowRight } from '@/components/icons';
import { useTypingEffect } from '../../hooks/useTypingEffect';
import MouseFollower from './MouseFollower';
import './HeroSection.css';

const HeroSection = () => {
  const roles = [
    "Front-End Developer",
    "UI/UX Enthusiast",
    "React Specialist",
    "Creative Problem Solver"
  ];
  
  const typedText = useTypingEffect(roles, 120, 80, 2000);

  return (
    <section id="hero" className="hero-section">
      <MouseFollower />
      
      <div className="container hero-container">
        <div className="hero-content">
          <div className="opacity-0 animate-slideUp" style={{ animationDelay: '0.1s' }}>
            <p className="hero-greeting">Hi, I'm</p>
          </div>
          
          <div className="opacity-0 animate-slideUp" style={{ animationDelay: '0.3s' }}>
            <h1 className="hero-name">Ricardo Ribeiro</h1>
          </div>
          
          <div className="opacity-0 animate-slideUp hero-role-wrapper" style={{ animationDelay: '0.5s' }}>
            <h2 className="hero-role">
              {typedText}
              <span className="animate-blink">|</span>
            </h2>
          </div>
          
          <div className="opacity-0 animate-slideUp" style={{ animationDelay: '0.7s' }}>
            <p className="hero-description">
              I craft beautiful, responsive web experiences with clean code and attention to detail.
            </p>
          </div>
          
          <div className="hero-buttons opacity-0 animate-slideUp" style={{ animationDelay: '0.9s' }}>
            <a href="#work" className="btn btn-primary">
              View Work 
              <ArrowRight size={20} />
            </a>
            <a href="#contact" className="btn btn-secondary">
              Contact Me
            </a>
          </div>
        </div>
      </div>

      <div className="floating-elements">
        <div className="float-dot blue" style={{ animationDelay: '0s' }} />
        <div className="float-dot purple" style={{ animationDelay: '1s' }} />
        <div className="float-dot pink" style={{ animationDelay: '2s' }} />
        <div className="float-dot blue-light" style={{ animationDelay: '1.5s' }} />
      </div>
    </section>
  );
};

export default HeroSection;