import React from 'react';
import { motion } from 'framer-motion';

export function OpeningVerse() {
  return (
    <section className="w-full bg-[#F5F2EB] py-[20vh] px-6 relative flex justify-center text-center overflow-hidden">
      {/* Subtle texture could go here if using image, but we'll stick to color #F5F2EB */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}></div>
      
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="max-w-4xl mx-auto flex flex-col items-center"
      >
        <div className="w-16 h-[1px] bg-primary/40 mb-12"></div>
        
        <h2 className="font-display italic text-3xl md:text-5xl lg:text-6xl text-foreground leading-[1.4] mb-8 font-light tracking-wide">
          "sarva-dharmān parityajya mām ekaṁ śaraṇaṁ vraja... Abandon all varieties of religion and just surrender unto Me."
        </h2>
        
        <p className="font-sans text-sm tracking-widest text-secondary uppercase font-medium">
          Bhagavad Gita 18.66
        </p>
        
        <div className="w-16 h-[1px] bg-primary/40 mt-12"></div>
      </motion.div>
    </section>
  );
}
