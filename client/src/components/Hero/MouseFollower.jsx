import { useState, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

const MouseFollower = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const { theme } = useTheme();

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const gradientLight = 'radial-gradient(circle, rgba(147, 51, 234, 0.5) 0%, rgba(236, 72, 153, 0.3) 50%, transparent 70%)';
  const gradientDark = 'radial-gradient(circle, rgba(59, 130, 246, 0.6) 0%, rgba(147, 51, 234, 0.4) 50%, transparent 70%)';

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      pointerEvents: 'none',
      overflow: 'hidden',
      zIndex: 0
    }}>
      <div style={{
        position: 'absolute',
        width: '384px',
        height: '384px',
        borderRadius: '50%',
        filter: 'blur(60px)',
        opacity: 0.5,
        transition: 'all 1s ease-out',
        background: theme === 'dark' ? gradientDark : gradientLight,
        left: `${mousePosition.x - 192}px`,
        top: `${mousePosition.y - 192}px`,
      }} />
      <div style={{
        position: 'absolute',
        width: '256px',
        height: '256px',
        borderRadius: '50%',
        filter: 'blur(40px)',
        opacity: 0.4,
        transition: 'all 0.7s ease-out',
        background: theme === 'dark' 
          ? 'radial-gradient(circle, rgba(236, 72, 153, 0.5) 0%, transparent 70%)'
          : 'radial-gradient(circle, rgba(59, 130, 246, 0.4) 0%, transparent 70%)',
        left: `${mousePosition.x - 128}px`,
        top: `${mousePosition.y - 128}px`,
      }} />
    </div>
  );
};

export default MouseFollower;