import React from 'react';
import { useGallery } from '../hooks/useGallery';
import { useLenis } from '../hooks/useLenis';
import { Nav } from '../components/Nav';
import { Hero } from '../components/Hero';
import { OpeningVerse } from '../components/OpeningVerse';
import { EditorialLayout } from '../components/EditorialLayout';
import { VideoSection } from '../components/VideoSection';
import { AboutSection } from '../components/AboutSection';
import { FinalBlessing } from '../components/FinalBlessing';
import { motion, AnimatePresence } from 'framer-motion';

export default function Home() {
  useLenis();
  const { data: galleryItems } = useGallery();

  return (
    <div className="w-full min-h-screen bg-background text-foreground">
      <Nav />
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.2 }}
        className="w-full flex flex-col"
      >
        <Hero />
        <OpeningVerse />
        {galleryItems.length > 0 && <EditorialLayout items={galleryItems} />}
        <VideoSection />
        <AboutSection />
        <FinalBlessing />
      </motion.div>
    </div>
  );
}
