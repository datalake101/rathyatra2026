import { useRoute, Link } from "wouter";
import { useFestivals, useGallery } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowLeft, Info, Play } from "lucide-react";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function FestivalDetail() {
  const [, params] = useRoute("/festivals/:slug");
  const { data: festivals, isLoading: isFestivalsLoading } = useFestivals();
  const { data: gallery, isLoading: isGalleryLoading } = useGallery();

  const festival = festivals?.find(f => f.slug === params?.slug);
  const festivalPhotos = gallery?.filter(g => g.festivalSlug === params?.slug) || [];

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  if (isFestivalsLoading) {
    return (
      <div className="w-full min-h-[100dvh]">
        <Skeleton className="w-full h-[60vh] rounded-none bg-muted/30" />
        <div className="max-w-4xl mx-auto px-6 py-24">
          <Skeleton className="w-32 h-4 mb-12 bg-muted/50" />
          <Skeleton className="w-2/3 h-16 mb-12 bg-muted/50" />
          <Skeleton className="w-full h-4 mb-4 bg-muted/50" />
          <Skeleton className="w-full h-4 mb-4 bg-muted/50" />
          <Skeleton className="w-5/6 h-4 mb-16 bg-muted/50" />
        </div>
      </div>
    );
  }

  if (!festival) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-40 text-center">
        <h1 className="font-display italic text-5xl font-light mb-6">Festival not found</h1>
        <p className="font-sans font-light text-muted-foreground mb-12">The festival you're looking for doesn't exist or has been moved.</p>
        <Link href="/festivals" className="font-sans font-light text-[12px] tracking-widest uppercase text-primary border-b border-primary/30 hover:border-primary pb-1 transition-colors duration-[600ms]">
          Return to Festivals
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Hero Image */}
      <div className="relative w-full h-[60vh] min-h-[500px]">
        <img 
          src={festival.heroImage} 
          alt={festival.name} 
          className="w-full h-full object-cover filter brightness-[0.85] grayscale-[20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
      </div>

      <div className="max-w-5xl mx-auto px-6 -mt-48 relative z-10 pb-32">
        <Link href="/festivals" className="group inline-flex items-center font-sans font-light text-[11px] tracking-widest uppercase text-foreground/50 hover:text-primary mb-12 transition-colors duration-[600ms]">
          <ArrowLeft className="w-4 h-4 mr-3 transition-transform duration-[600ms] group-hover:-translate-x-2" strokeWidth={1} /> 
          Back to Festivals
        </Link>

        <div className="bg-card shadow-card p-10 md:p-20 mb-24 relative before:absolute before:inset-0 before:m-2">
          <div className="mb-6 flex items-center gap-4">
            <div className="w-8 h-[1px] bg-primary"></div>
            <span className="font-sans font-light text-[10px] tracking-[0.3em] uppercase text-primary">Vaishnava Calendar</span>
          </div>
          
          <h1 className="font-display italic font-light text-5xl md:text-7xl lg:text-8xl mb-12 text-foreground tracking-tight leading-[0.9]">{festival.name}</h1>
          
          <div className="flex items-start gap-5 shadow-card p-6 mb-16 bg-background/50">
            <Info className="w-5 h-5 shrink-0 text-primary mt-0.5" strokeWidth={1} />
            <p className="font-sans font-light text-[13px] tracking-wide text-foreground/80">{festival.lunarDateNote}</p>
          </div>

          <div className="font-sans font-light text-[15px] md:text-[17px] leading-[2] text-foreground/70 mb-16 space-y-8">
            <p className="text-xl leading-[1.8] text-foreground/90 font-display italic">{festival.longDescription.split('\n')[0]}</p>
            {festival.longDescription.split('\n').slice(1).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          <div className="border-t border-border pt-16">
            <h2 className="font-display font-light text-4xl mb-8">How It Is Observed</h2>
            <p className="font-sans font-light text-[15px] leading-[2] text-foreground/70">{festival.howObserved}</p>
          </div>
        </div>

        {/* Gallery Strip */}
        {festivalPhotos.length > 0 && (
          <div>
            <div className="flex items-center gap-6 mb-12 pb-6">
              <h2 className="font-display font-light text-4xl">Scenes from {festival.name}</h2>
              <div className="flex-grow"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {festivalPhotos.map((photo, idx) => (
                <div 
                  key={photo.id} 
                  className="aspect-square cursor-pointer group relative overflow-hidden bg-card shadow-card transition-all duration-[700ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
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
                  <img 
                    src={photo.thumbnail} 
                    alt={photo.alt} 
                    className="w-full h-full object-cover transition-transform duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-110 filter brightness-[0.85] group-hover:brightness-100"
                  />
                  {photo.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-background/20 group-hover:bg-background/40 transition-colors duration-[600ms]">
                      <div className="w-16 h-16 rounded-full flex items-center justify-center backdrop-blur-sm shadow-card group-hover:shadow-card-hover transition-all duration-[600ms]">
                        <Play className="w-6 h-6 text-white ml-1 group-hover:text-primary transition-colors duration-[600ms]" strokeWidth={1} />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[600ms] flex items-end p-8">
                    <p className="text-foreground/90 font-sans font-light text-[13px] leading-relaxed transform translate-y-4 group-hover:translate-y-0 transition-transform duration-[600ms]">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setLightboxIndex(null)}
          >
            <div className="absolute top-10 right-10 text-foreground/50 hover:text-primary cursor-pointer p-2 transition-colors duration-[600ms]">
              <span className="font-sans font-light text-[11px] uppercase tracking-[0.3em]">Close</span>
            </div>
            
            <div 
              className="max-w-6xl w-full max-h-[85vh] relative flex flex-col"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative flex-grow flex items-center justify-center mb-8">
                {festivalPhotos[lightboxIndex].type === "video" ? (
                  <div className="aspect-video w-full max-w-5xl shadow-panel">
                    <iframe 
                      src={`${festivalPhotos[lightboxIndex].source}?autoplay=1`} 
                      className="w-full h-full border-0"
                      allow="autoplay; encrypted-media; picture-in-picture" 
                      allowFullScreen
                    />
                  </div>
                ) : (
                  <img 
                    src={festivalPhotos[lightboxIndex].source} 
                    alt={festivalPhotos[lightboxIndex].alt} 
                    className="max-w-full max-h-[70vh] object-contain shadow-panel p-2 bg-card/50"
                  />
                )}
              </div>
              <div className="text-center max-w-2xl mx-auto">
                <p className="font-display italic text-2xl font-light text-foreground mb-4">{festivalPhotos[lightboxIndex].caption}</p>
                <div className="font-sans font-light text-[10px] uppercase tracking-[0.3em] text-primary">
                  {lightboxIndex + 1} / {festivalPhotos.length}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}