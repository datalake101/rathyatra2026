import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import { ParticleField } from './ParticleField';

export function Hero() {
  const bgRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!bgRef.current || !containerRef.current) return;

    // Background parallax & zoom
    gsap.to(bgRef.current, {
      yPercent: 30,
      scale: 1.08,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      },
    });
  }, []);

  const titleWords = "Ottawa Ratha Yatra".split(" ");

  return (
    <section 
      id="home" 
      ref={containerRef} 
      className="relative w-full h-[100svh] overflow-hidden bg-foreground flex flex-col items-center justify-center"
    >
      <div 
        ref={bgRef}
        className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center origin-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1601921072-c60bf5bd8e1f?w=1600&h=900&fit=crop&auto=format)' }}
      />
      
      {/* Vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none z-10" />
      <div className="absolute inset-0 bg-primary/10 mix-blend-overlay pointer-events-none z-10" />
      
      <ParticleField />

      <div className="relative z-20 container mx-auto px-6 flex flex-col items-center justify-center text-center pt-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-primary text-sm tracking-[0.3em] uppercase mb-6 font-medium"
        >
          Ottawa, Canada · Festival of Lord Jagannath
        </motion.div>

        <h1 className="font-display italic text-6xl md:text-8xl lg:text-[9vw] leading-tight text-white mb-6">
          {titleWords.map((word, i) => (
            <span key={i} className="inline-block overflow-hidden pb-2 mr-[0.2em]">
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{
                  duration: 1.2,
                  ease: [0.16, 1, 0.3, 1],
                  delay: 0.8 + i * 0.15,
                }}
                className="inline-block"
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 1.5 }}
          className="font-serif text-xl md:text-2xl text-white/90 max-w-2xl font-light"
        >
          A Sacred Journey Through the Streets of the Capital
        </motion.p>

        <motion.a
          href="#journey"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 2 }}
          className="mt-16 px-8 py-3 border border-primary/50 text-white hover:bg-primary hover:text-white hover:border-primary transition-all duration-500 tracking-widest text-sm uppercase group"
        >
          Begin the Journey
        </motion.a>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 2.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-4"
      >
        <div className="w-[1px] h-16 bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "200%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 bg-primary"
          />
        </div>
      </motion.div>
      
      <div className="absolute bottom-8 left-8 z-20 text-primary font-display italic text-lg opacity-80 hidden md:block">
        Jai Jagannath
      </div>
    </section>
  );
}
