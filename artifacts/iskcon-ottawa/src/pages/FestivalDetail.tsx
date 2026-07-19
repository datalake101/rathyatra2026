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
      <div className="w-full animate-pulse">
        <Skeleton className="w-full h-[50vh] rounded-none" />
        <div className="max-w-4xl mx-auto px-6 py-16">
          <Skeleton className="w-24 h-4 mb-8" />
          <Skeleton className="w-3/4 h-12 mb-8" />
          <Skeleton className="w-full h-4 mb-4" />
          <Skeleton className="w-full h-4 mb-4" />
          <Skeleton className="w-5/6 h-4 mb-12" />
        </div>
      </div>
    );
  }

  if (!festival) {
    return (
      <div className="max-w-4xl mx-auto px-6 py-32 text-center">
        <h1 className="text-3xl font-serif mb-4">Festival not found</h1>
        <p className="text-muted-foreground mb-8">The festival you're looking for doesn't exist or has been moved.</p>
        <Link href="/festivals" className="text-primary hover:underline">
          Return to Festivals
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full bg-background">
      {/* Hero Image */}
      <div className="relative w-full h-[40vh] md:h-[60vh] min-h-[400px]">
        <img 
          src={festival.heroImage} 
          alt={festival.name} 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
      </div>

      <div className="max-w-4xl mx-auto px-6 -mt-32 relative z-10 pb-20">
        <Link href="/festivals" className="inline-flex items-center text-sm font-medium text-foreground/70 hover:text-foreground mb-8 bg-background/50 backdrop-blur-md px-3 py-1.5 rounded-sm border border-border">
          <ArrowLeft className="w-4 h-4 mr-2" /> Back to Festivals
        </Link>

        <div className="bg-card border border-border p-8 md:p-12 shadow-sm mb-16">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif mb-8 text-foreground">{festival.name}</h1>
          
          <div className="flex items-start gap-3 bg-[var(--color-section-festivals)]/10 border border-[var(--color-section-festivals)]/20 p-4 mb-10 text-sm text-[var(--color-section-festivals)] dark:text-[var(--color-section-festivals)]/80">
            <Info className="w-5 h-5 shrink-0" />
            <p>{festival.lunarDateNote}</p>
          </div>

          <div className="prose prose-stone dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:text-foreground/80 mb-12">
            <p className="text-lg lead">{festival.longDescription}</p>
          </div>

          <div className="border-t border-border pt-8">
            <h2 className="text-xl font-serif mb-4">How It Is Observed</h2>
            <p className="text-foreground/80">{festival.howObserved}</p>
          </div>
        </div>

        {/* Gallery Strip */}
        {festivalPhotos.length > 0 && (
          <div>
            <h2 className="text-2xl font-serif mb-6 border-b border-border pb-2">Scenes from {festival.name}</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {festivalPhotos.map((photo, idx) => (
                <div 
                  key={photo.id} 
                  className="aspect-square cursor-pointer group relative overflow-hidden bg-muted border border-border"
                  onClick={() => setLightboxIndex(idx)}
                >
                  <img 
                    src={photo.thumbnail} 
                    alt={photo.alt} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {photo.type === "video" && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                      <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 text-black ml-1" />
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <p className="text-white text-xs line-clamp-2">{photo.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Simple Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setLightboxIndex(null)}
          >
            <div className="absolute top-6 right-6 text-white/50 hover:text-white cursor-pointer p-2">
              <span className="text-sm font-medium uppercase tracking-widest">Close (Esc)</span>
            </div>
            
            <div 
              className="max-w-5xl w-full max-h-[80vh] relative"
              onClick={e => e.stopPropagation()}
            >
              {festivalPhotos[lightboxIndex].type === "video" ? (
                <div className="aspect-video w-full">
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
                  className="w-full h-auto max-h-[75vh] object-contain mx-auto"
                />
              )}
              <div className="mt-4 text-center">
                <p className="text-white/80 text-sm">{festivalPhotos[lightboxIndex].caption}</p>
                <div className="text-white/40 text-xs mt-2">
                  {lightboxIndex + 1} of {festivalPhotos.length}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
