import { Mail, Github, Linkedin, Download } from '@/components/icons';

import './ContactSection.css';

const ContactSection = () => {
  const handleDownloadCV = () => {
    const cvUrl = '/cv/CV - Ricardo Ribeiro - Assinado.pdf';
    const link = document.createElement('a');
    link.href = cvUrl;
    link.download = 'CV - Ricardo Ribeiro - Assinado.pdf';
    link.click();
  };

  return (
    <section id="contact" className="contact-section">
      <div className="container">
        <div className="contact-content">
          <h2 className="section-title">Let's Work Together</h2>
          <p className="section-subtitle">
            I'm always interested in hearing about new projects and opportunities.
          </p>
          
          <div className="social-links">
            <a
              href="mailto:ricardo-ribeiro12@hotmail.com"
              className="social-icon"
              aria-label="Email"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={24} />
            </a>
            <a
              href="https://github.com/ricardoribeiro"
              className="social-icon"
              aria-label="GitHub"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={24} />
            </a>
            <a
              href="https://www.linkedin.com/in/ricardo-ribeiro-602a50b4/"
              className="social-icon"
              aria-label="LinkedIn"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={24} />
            </a>
            <button
              onClick={handleDownloadCV}
              className="social-icon download-cv"
              aria-label="Download CV"
              title="Download CV"
            >
              <Download size={24} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;