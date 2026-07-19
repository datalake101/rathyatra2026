import { useRoute, useLocation } from "wouter";
import { useGallery } from "@/hooks/use-data";
import { useState, useEffect, useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Play, Camera, Film, X, ChevronLeft, ChevronRight } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";

export default function Gallery() {
  const [location, setLocation] = useLocation();
  const { data: gallery, isLoading } = useGallery();
  
  // Parse category from URL query string manually since wouter's useRoute doesn't parse queries
  const urlParams = new URLSearchParams(window.location.search);
  const initialCategory = urlParams.get("category") || "all";
  
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Sync state with URL changes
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

  // Lightbox keyboard navigation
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
    <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20">
      <div className="mb-12 border-b border-border pb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-[2px] w-8 bg-[var(--color-section-gallery)]"></div>
          <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Media Archive</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">Gallery</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          Visual glimpses into the spiritual life, festivals, and beauty of ISKCON Ottawa and beyond.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-10">
        {categories.map(cat => (
          <button
            key={cat.id}
            onClick={() => setCategory(cat.id)}
            className={`px-4 py-2 text-sm transition-colors border ${
              activeCategory === cat.id 
                ? "bg-[var(--color-section-gallery)] border-[var(--color-section-gallery)] text-white" 
                : "bg-background border-border text-foreground hover:border-[var(--color-section-gallery)]/50"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <Skeleton key={i} className="aspect-[4/3] w-full rounded-none" />
          ))}
        </div>
      ) : filteredGallery.length === 0 ? (
        <div className="py-20 text-center border border-border border-dashed bg-card/50">
          <Camera className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
          <h3 className="font-serif text-xl mb-2">No media found</h3>
          <p className="text-muted-foreground text-sm">No items found for this category.</p>
        </div>
      ) : (
        <motion.div 
          layout 
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredGallery.map((item, idx) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2 }}
                key={item.id}
                className="group relative aspect-[4/3] overflow-hidden bg-muted border border-border cursor-pointer"
                onClick={() => setLightboxIndex(idx)}
              >
                <img 
                  src={item.thumbnail} 
                  alt={item.alt} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.95]"
                  loading="lazy"
                />
                
                {/* Type Badge */}
                <div className="absolute top-3 left-3 flex gap-2">
                  <Badge variant="secondary" className="bg-black/60 text-white hover:bg-black/60 border-none backdrop-blur-sm px-2 py-1 flex items-center gap-1.5 shadow-none">
                    {item.type === "video" ? <Film className="w-3 h-3" /> : <Camera className="w-3 h-3" />}
                    <span className="text-[10px] uppercase tracking-wider">{item.type}</span>
                  </Badge>
                </div>

                {/* Video Play Overlay */}
                {item.type === "video" && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-5 h-5 text-black ml-1" />
                    </div>
                  </div>
                )}

                {/* Hover Caption */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="text-[10px] text-[var(--color-section-gallery)] uppercase tracking-wider font-semibold mb-1">
                      {item.category}
                    </div>
                    <p className="text-white text-sm line-clamp-2 leading-tight">
                      {item.caption}
                    </p>
                  </div>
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
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
            onClick={() => setLightboxIndex(null)}
          >
            {/* Top Bar */}
            <div className="absolute top-0 left-0 right-0 p-4 flex justify-between items-center z-10 bg-gradient-to-b from-black/80 to-transparent">
              <div className="text-white/60 text-sm font-medium tracking-widest uppercase">
                {filteredGallery[lightboxIndex].category}
              </div>
              <button 
                onClick={(e) => { e.stopPropagation(); setLightboxIndex(null); }}
                className="text-white/60 hover:text-white p-2 transition-colors"
                aria-label="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            
            {/* Navigation Arrows */}
            <button 
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 z-10"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(prev => prev !== null && prev > 0 ? prev - 1 : filteredGallery.length - 1);
              }}
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            
            <button 
              className="absolute right-4 top-1/2 -translate-y-1/2 text-white/50 hover:text-white p-4 z-10"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(prev => prev !== null && prev < filteredGallery.length - 1 ? prev + 1 : 0);
              }}
            >
              <ChevronRight className="w-8 h-8" />
            </button>
            
            {/* Content */}
            <div 
              className="w-full max-w-6xl h-full flex flex-col items-center justify-center p-12 md:p-24"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative w-full h-full flex flex-col items-center justify-center">
                {filteredGallery[lightboxIndex].type === "video" ? (
                  <div className="w-full aspect-video shadow-2xl">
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
                    className="max-w-full max-h-[70vh] object-contain shadow-2xl"
                  />
                )}
                <div className="mt-8 text-center max-w-2xl">
                  <p className="text-white/90 text-lg font-serif">{filteredGallery[lightboxIndex].caption}</p>
                  <div className="text-white/40 text-xs mt-3 font-medium tracking-widest uppercase">
                    {lightboxIndex + 1} / {filteredGallery.length}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
