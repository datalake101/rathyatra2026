import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';

export function ParticleField() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    
    // Create 8 particles
    for (let i = 0; i < 8; i++) {
      const particle = document.createElement('div');
      particle.className = 'absolute rounded-full bg-primary/40 blur-[1px] pointer-events-none';
      
      const size = Math.random() * 4 + 2;
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      
      const startX = Math.random() * 100;
      const startY = Math.random() * 100 + 100; // Start below the screen
      
      particle.style.left = `${startX}%`;
      particle.style.top = `${startY}%`;
      
      container.appendChild(particle);
      
      gsap.to(particle, {
        y: `-=${Math.random() * 300 + 300}`,
        x: `+=${Math.random() * 100 - 50}`,
        opacity: Math.random() * 0.5 + 0.2,
        duration: Math.random() * 10 + 10,
        repeat: -1,
        ease: 'none',
        delay: Math.random() * -20,
      });
    }
    
    return () => {
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none z-10" />;
}
