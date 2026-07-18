import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { GalleryItem } from '../hooks/useGallery';

export function ImageBlock({ 
  item, 
  className = "", 
  imgClassName = "",
  parallax = true 
}: { 
  item: GalleryItem;
  className?: string;
  imgClassName?: string;
  parallax?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    if (!containerRef.current || !imgRef.current) return;

    // Reveal animation
    gsap.fromTo(containerRef.current,
      { clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)', opacity: 0 },
      { 
        clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)', 
        opacity: 1,
        duration: 1.5, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 85%',
        }
      }
    );

    if (parallax) {
      gsap.fromTo(imgRef.current,
        { scale: 1.15, yPercent: -5 },
        {
          scale: 1,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          }
        }
      );
    }
  }, [parallax]);

  return (
    <div ref={containerRef} className={`relative group overflow-hidden ${className}`}>
      <div className="w-full h-full overflow-hidden bg-muted">
        <img
          ref={imgRef}
          src={item.url}
          alt={item.caption}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-105 ${imgClassName}`}
        />
      </div>
      
      {/* Caption overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none flex flex-col justify-end p-6 md:p-10">
        <p className="text-white font-serif text-lg md:text-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
          {item.caption}
        </p>
        <p className="text-white/70 font-sans text-xs uppercase tracking-widest mt-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-75">
          {item.location}
        </p>
      </div>
    </div>
  );
}
