import React from 'react';
import { motion } from 'framer-motion';

export function VideoSection() {
  return (
    <section id="videos" className="w-full bg-[#1F1F1F] py-24 md:py-40 px-6">
      <div className="container mx-auto">
        <div className="flex flex-col items-center mb-16">
          <div className="w-12 h-[2px] bg-primary mb-8" />
          <h2 className="font-display italic text-4xl md:text-6xl text-[#FAF8F3] text-center">
            Witness the Journey
          </h2>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="max-w-[1200px] mx-auto w-full aspect-video rounded-sm overflow-hidden shadow-2xl relative group bg-black"
        >
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube-nocookie.com/embed/E41LJO_Rap4?modestbranding=1&rel=0&color=white" 
            title="Ottawa Ratha Yatra Cinematic" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            referrerPolicy="strict-origin-when-cross-origin" 
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          ></iframe>
        </motion.div>

        {/* Video Thumbnail Strip */}
        <div className="max-w-[1200px] mx-auto mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Thumbnail 
            title="The Procession" 
            duration="4:20" 
            img="https://images.unsplash.com/photo-1561049501-e1f96bdd98fd?w=600&h=400&fit=crop"
          />
          <Thumbnail 
            title="Voices of Devotion" 
            duration="3:15" 
            img="https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=600&h=400&fit=crop"
          />
          <Thumbnail 
            title="Festival Highlights" 
            duration="2:45" 
            img="https://images.unsplash.com/photo-1524117074681-31bd4de22ad3?w=600&h=400&fit=crop"
          />
        </div>
      </div>
    </section>
  );
}

function Thumbnail({ title, duration, img }: { title: string, duration: string, img: string }) {
  return (
    <div className="group cursor-pointer">
      <div className="aspect-video relative overflow-hidden rounded-sm mb-4 bg-black">
        <img 
          src={img} 
          alt={title} 
          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
        />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
          <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center border border-white/40">
            <svg className="w-4 h-4 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
          </div>
        </div>
        <div className="absolute bottom-2 right-2 bg-black/80 backdrop-blur text-white text-[10px] font-mono px-2 py-1 rounded-sm">
          {duration}
        </div>
      </div>
      <h4 className="text-[#FAF8F3]/90 font-serif text-lg group-hover:text-primary transition-colors">{title}</h4>
    </div>
  );
}
