'use client';

import { useEffect, useState } from 'react';

export default function BackgroundGlow() {
  const [position, setPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Set initial position to center of screen
    setPosition({
      x: window.innerWidth / 2,
      y: window.innerHeight / 2
    });

    const handleMouseMove = (e) => {
      // Use requestAnimationFrame for smooth performance
      requestAnimationFrame(() => {
        setPosition({ x: e.clientX, y: e.clientY });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      className="bg-glow"
      style={{
        WebkitMaskImage: `radial-gradient(400px circle at ${position.x}px ${position.y}px, black 0%, transparent 100%)`,
        maskImage: `radial-gradient(400px circle at ${position.x}px ${position.y}px, black 0%, transparent 100%)`,
      }}
    />
  );
}
