import { useRoute, useLocation } from "wouter";
import { useGallery } from "@/hooks/use-data";
import { useState, useEffect, useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Play, Camera, Film, X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Gallery() {
  const [location, setLocation] = useLocation();
  const { data: gallery, isLoading } = useGallery();
  
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get("category") || "all";
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    const currentParam = new URLSearchParams(window.location.search).get("category") || "all";
    if (currentParam !== activeCategory) {
      setActiveCategory(currentParam);
    }
  }, [location]);

  const setCategory = (cat: string) => {
    setActiveCategory(cat);
    if (cat === "all") {
      setLocation("/gallery");
    } else {
      setLocation(`/gallery?category=${cat}`);
    }
  };

  const categories = [
    { id: "all", label: "All" },
    { id: "festival-photography", label: "Festival Photography" },
    { id: "deity-darshan", label: "Deity Darshan" },
    { id: "devotee-life-kirtan", label: "Devotee Life & Kirtan" },
    { id: "temple-architecture", label: "Temple Architecture" },
    { id: "video-highlights", label: "Video Highlights" },
    { id: "behind-the-scenes", label: "Behind the Scenes" }
  ];

  const filteredGallery = useMemo(() => {
    if (!gallery) return [];
    if (activeCategory === "all") return gallery;
    return gallery.filter(item => item.categorySlug === activeCategory);
  }, [gallery, activeCategory]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") {
        setLightboxIndex(prev => prev !== null && prev > 0 ? prev - 1 : filteredGallery.length - 1);
      }
      if (e.key === "ArrowRight") {
        setLightboxIndex(prev => prev !== null && prev < filteredGallery.length - 1 ? prev + 1 : 0);
      }
    };
    
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lightboxIndex, filteredGallery.length]);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32">
      <div className="mb-16 pb-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-primary"></div>
          <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">Media Archive</span>
        </div>
        <h1 className="font-display font-light text-5xl md:text-7xl lg:text-8xl mb-8 tracking-tight">Gallery</h1>
        <p className="font-sans font-light text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Visual glimpses into the spiritual life, festivals, and beauty of ISKCON Ottawa and beyond.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-x-8 gap-y-4 mb-16 pb-6">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`font-sans font-light text-[12px] tracking-[0.1em] uppercase transition-colors duration-[600ms] pb-2 relative ${
              activeCategory === cat.id 
                ? "text-primary" 
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {cat.label}
            {activeCategory === cat.id && (
              <motion.div 
                layoutId="activeCategory"
                className="absolute bottom-0 left-0 w-full h-[1px] bg-primary"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <Skeleton key={i} className="aspect-[4/3] w-full rounded-none bg-card" />
          ))}
        </div>
      ) : filteredGallery.length === 0 ? (
        <div className="py-32 text-center shadow-card bg-card/30">
          <Camera className="w-10 h-10 mx-auto text-muted-foreground/30 mb-6" strokeWidth={1} />
          <h3 className="font-display italic text-2xl font-light mb-3">No media found</h3>
          <p className="font-sans font-light text-[13px] text-muted-foreground">Try selecting a different category.</p>
        </div>
      ) : (
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
                key={item.id}
                className="group relative aspect-[4/3] overflow-hidden bg-card shadow-card cursor-pointer transition-all duration-[700ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                style={{ transition: "box-shadow 700ms cubic-bezier(0.25,0.1,0.25,1), transform 700ms cubic-bezier(0.25,0.1,0.25,1)" }}
                onClick={() => setLightboxIndex(idx)}
                onMouseEnter={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "0 2px 6px rgba(0,0,0,0.65), 0 12px 36px rgba(0,0,0,0.50), 0 28px 72px rgba(0,0,0,0.35)";
                  el.style.transform = "translateY(-4px)";
                }}
                onMouseLeave={e => {
                  const el = e.currentTarget as HTMLElement;
                  el.style.boxShadow = "";
                  el.style.transform = "translateY(0)";
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/10 to-transparent opacity-80 z-10 mix-blend-multiply group-hover:opacity-40 transition-opacity duration-[600ms]" />
                <img 
                  src={item.thumbnail} 
                  alt={item.alt} 
                  className="w-full h-full object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-105 filter brightness-90 grayscale-[20%] group-hover:grayscale-0"
                  loading="lazy"
                />
                
                <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
                  <div className="bg-background/80 backdrop-blur-md px-3 py-1.5 shadow-input">
                    {item.type === "video" ? <Film className="w-3 h-3 text-primary" strokeWidth={1} /> : <Camera className="w-3 h-3 text-foreground/50" strokeWidth={1} />}
                  </div>
                </div>

                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-sm shadow-card group-hover:shadow-card-hover transition-all duration-[600ms]">
                      <Play className="w-5 h-5 text-white ml-1 group-hover:text-primary transition-colors duration-[600ms]" strokeWidth={1} />
                    </div>
                  </div>
                )}

                <div className="absolute bottom-0 left-0 w-full p-6 z-20 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-[600ms] ease-[cubic-bezier(0.76,0,0.24,1)]">
                  <div className="font-sans font-light text-[9px] tracking-[0.2em] text-primary uppercase mb-2">
                    {item.category}
                  </div>
                  <p className="font-display italic text-xl font-light text-white leading-tight line-clamp-2">
                    {item.caption}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            <div className="absolute top-10 left-10 z-50">
              <span className="font-sans font-light text-[10px] tracking-[0.3em] uppercase text-primary shadow-input px-4 py-2">
                {filteredGallery[lightboxIndex].category}
              </span>
            </div>
            
            <button 
              onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
              className="absolute top-10 right-10 z-50 text-foreground/50 hover:text-primary p-2 transition-colors duration-[600ms]"
            >
              <span className="font-sans font-light text-[10px] tracking-[0.3em] uppercase">Close</span>
            </button>
            
            <button 
              className="absolute left-10 top-1/2 -translate-y-1/2 z-50 text-foreground/30 hover:text-primary transition-colors duration-[600ms] p-4"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(prev => prev !== null && prev > 0 ? prev - 1 : filteredGallery.length - 1);
              }}
            >
              <ChevronLeft className="w-10 h-10" strokeWidth={1} />
            </button>
            
            <button 
              className="absolute right-10 top-1/2 -translate-y-1/2 z-50 text-foreground/30 hover:text-primary transition-colors duration-[600ms] p-4"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(prev => prev !== null && prev < filteredGallery.length - 1 ? prev + 1 : 0);
              }}
            >
              <ChevronRight className="w-10 h-10" strokeWidth={1} />
            </button>
            
            <div 
              className="w-full max-w-7xl h-full flex flex-col items-center justify-center p-20"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative w-full h-[70vh] flex items-center justify-center mb-10">
                {filteredGallery[lightboxIndex].type === "video" ? (
                  <div className="w-full max-w-5xl aspect-video shadow-panel">
                    <iframe 
                      src={`${filteredGallery[lightboxIndex].source}?autoplay=1`} 
                      className="w-full h-full border-0"
                      allow="autoplay; encrypted-media; picture-in-picture" 
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <img 
                    src={filteredGallery[lightboxIndex].source} 
                    alt={filteredGallery[lightboxIndex].alt} 
                    className="max-w-full max-h-full object-contain shadow-panel p-3 bg-card"
                  />
                )}
              </div>
              <div className="text-center max-w-3xl mx-auto">
                <p className="font-display italic text-3xl font-light text-foreground mb-4">{filteredGallery[lightboxIndex].caption}</p>
                <div className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-foreground/40 mt-6">
                  {lightboxIndex + 1} <span className="mx-2 text-border">/</span> {filteredGallery.length}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}