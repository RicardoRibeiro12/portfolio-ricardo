import { useEffect } from 'react';
import Header from '../components/Header/Header';
import HeroSection from '../components/Hero/HeroSection';
import WorkSection from '../components/Work/WorkSection';
import AboutSection from '../components/About/AboutSection';
import ContactSection from '../components/Contact/ContactSection';
import Footer from '../components/Footer/Footer';

const PublicLayout = () => {
  useEffect(() => {
    // Smooth scroll
    const handleClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (target) {
        e.preventDefault();
        const element = document.querySelector(target.getAttribute('href'));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <WorkSection />
        <AboutSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
};

export default PublicLayout;