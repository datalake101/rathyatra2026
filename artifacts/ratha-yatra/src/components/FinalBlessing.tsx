import React from 'react';
import { motion } from 'framer-motion';

export function FinalBlessing() {
  return (
    <section className="relative w-full h-[100svh] overflow-hidden bg-foreground flex items-center justify-center text-center">
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1500964757637-c85e8a162429?w=1600&h=900&fit=crop&auto=format)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-black/40" />
      
      <div className="relative z-10 container mx-auto px-6 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="font-display italic text-3xl md:text-5xl lg:text-[2.5rem] leading-[1.6] text-primary mb-8 tracking-wide">
            <p>Hare Krishna Hare Krishna</p>
            <p>Krishna Krishna Hare Hare</p>
            <div className="h-4"></div>
            <p>Hare Rama Hare Rama</p>
            <p>Rama Rama Hare Hare</p>
          </div>
          
          <div className="w-16 h-[1px] bg-primary/40 mx-auto my-12" />
          
          <p className="font-serif text-lg md:text-xl text-white/80 max-w-2xl mx-auto font-light leading-relaxed">
            May the holy names of Sri Sri Jagannath, Baladeva, Subhadra Devi, and Sri Krishna bring peace, devotion, and joy to every heart.
          </p>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-16 flex flex-col items-center gap-6"
        >
          <div className="font-display text-2xl text-white/90">
            <span className="text-primary mr-2">✿</span> ISKCON Ottawa
          </div>
          
          <p className="font-sans text-xs tracking-widest text-white/40 uppercase">
            © 2025 Ottawa Ratha Yatra Festival · All photographs taken with love and devotion
          </p>
        </motion.div>
      </div>
    </section>
  );
}
