import { useParams, Link } from "wouter";
import { useGallery } from "@/hooks/use-data";
import { ArrowLeft, Camera, Film, X } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Category display names + descriptions
const CATEGORIES: Record<string, { title: string; description: string; eyebrow: string }> = {
  "festival-photography": { eyebrow: "Media Archive", title: "Festival Photography", description: "Joyous celebrations and vibrant scenes from ISKCON Ottawa's annual festivals." },
  "deity-darshan": { eyebrow: "Media Archive", title: "Deity Darshan", description: "The beautiful forms of the Lord — photographs from our altar and temples worldwide." },
  "devotee-life-kirtan": { eyebrow: "Media Archive", title: "Devotee Life & Kirtan", description: "Congregational chanting, community service, and daily devotional life." },
  "temple-architecture": { eyebrow: "Media Archive", title: "Temple Architecture", description: "Sacred spaces — from simple home altars to grand temples around the world." },
  "video-highlights": { eyebrow: "Media Archive", title: "Video Highlights", description: "Lectures, kirtans, temple tours, and festival recordings." },
  "behind-the-scenes": { eyebrow: "Media Archive", title: "Behind the Scenes", description: "The service, preparation, and community that make each programme possible." },
};

export default function GalleryCategory() {
  const { category } = useParams<{ category: string }>();
  const { data: gallery, isLoading } = useGallery();
  const [lightbox, setLightbox] = useState<{ src: string; caption: string; type: string; videoId?: string } | null>(null);
  
  const meta = CATEGORIES[category ?? ""];
  const items = gallery?.filter(item => item.categorySlug === category) ?? [];
  
  if (!meta) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground font-sans font-light text-lg">Category not found.</p>
          <Link href="/gallery" className="text-primary text-sm tracking-widest uppercase mt-4 inline-block">← Gallery</Link>
        </div>
      </div>
    );
  }
  
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-20 pb-32">
        <Link href="/gallery" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-500 font-sans font-light text-[13px] tracking-widest uppercase mb-16">
          <ArrowLeft className="w-4 h-4" /> Gallery
        </Link>
        
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-[1px] bg-primary" />
          <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">{meta.eyebrow}</span>
        </div>
        
        <h1 className="font-display text-6xl md:text-8xl font-light text-foreground mb-6">{meta.title}</h1>
        <p className="font-sans font-light text-lg text-muted-foreground max-w-2xl mb-20">{meta.description}</p>
        
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-1">
            {Array.from({length: 8}).map((_, i) => (
              <div key={i} className="aspect-square bg-card animate-pulse" />
            ))}
          </div>
        ) : items.length === 0 ? (
          <p className="text-muted-foreground font-sans font-light">No items in this category yet.</p>
        ) : (
          <div className="columns-2 md:columns-3 lg:columns-4 gap-2 space-y-2">
            {items.map(item => (
              <div
                key={item.id}
                className="break-inside-avoid relative group cursor-pointer overflow-hidden"
                style={{ transition: "box-shadow 700ms cubic-bezier(0.25,0.1,0.25,1), transform 700ms cubic-bezier(0.25,0.1,0.25,1)" }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 32px rgba(0,0,0,0.6), 0 24px 64px rgba(0,0,0,0.45)"; (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.boxShadow = ""; (e.currentTarget as HTMLElement).style.transform = ""; }}
                onClick={() => {
                  let videoId = undefined;
                  if (item.type === "video" && item.source) {
                    const match = item.source.match(/embed\/([^?]+)/);
                    if (match) videoId = match[1];
                  }
                  setLightbox({ src: item.source, caption: item.caption, type: item.type, videoId });
                }}
              >
                <img src={item.thumbnail} alt={item.alt} className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.03]" loading="lazy" />
                <div className="absolute inset-0 bg-background/0 group-hover:bg-background/30 transition-colors duration-700" />
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <Film className="w-8 h-8 text-foreground" />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
      
      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/95 backdrop-blur-sm"
            onClick={() => setLightbox(null)}
          >
            <button className="absolute top-6 right-6 text-foreground/60 hover:text-foreground" onClick={() => setLightbox(null)}>
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="max-w-5xl w-full mx-6"
              onClick={e => e.stopPropagation()}
            >
              {lightbox.type === "video" && lightbox.videoId ? (
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${lightbox.videoId}?autoplay=0`}
                  className="w-full aspect-video shadow-panel"
                  allowFullScreen
                />
              ) : (
                <img src={lightbox.src} alt={lightbox.caption} className="w-full h-auto max-h-[80vh] object-contain shadow-panel" />
              )}
              {lightbox.caption && (
                <p className="mt-6 text-center font-display italic text-2xl font-light text-foreground">{lightbox.caption}</p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
