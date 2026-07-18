import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'wouter';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ${
        scrolled ? 'bg-background/90 backdrop-blur-md border-b border-border/50' : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        <Link href="/" className="group flex items-center gap-2 cursor-pointer">
          <span className={`font-display text-xl tracking-wide transition-colors ${scrolled ? 'text-foreground' : 'text-white'}`}>
            ISKCON Ottawa
          </span>
          <span className={`text-primary transition-opacity ${scrolled ? 'opacity-100' : 'opacity-80'}`}>✿</span>
        </Link>
        
        <nav className="hidden md:flex items-center gap-8">
          {['Home', 'Journey', 'Gallery', 'Videos', 'About'].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className={`text-sm tracking-widest uppercase transition-colors hover:text-primary ${
                scrolled ? 'text-foreground/70' : 'text-white/80 hover:text-white'
              }`}
            >
              {item}
            </a>
          ))}
        </nav>
      </div>
    </motion.header>
  );
}
