import { useFestivals } from "@/hooks/use-data";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Info } from "lucide-react";
import { motion } from "framer-motion";

export default function Festivals() {
  const { data: festivals, isLoading } = useFestivals();

  const sortedFestivals = festivals ? [...festivals].sort((a, b) => a.gridOrder - b.gridOrder) : [];

  return (
    <div className="w-full min-h-[100dvh] pb-32">
      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        <div className="mb-20 pb-16 flex flex-col md:flex-row md:items-end justify-between gap-12">
          <div>
            <div className="flex items-center gap-4 mb-6">
              <div className="h-[1px] w-12 bg-primary"></div>
              <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">The Vaishnava Calendar</span>
            </div>
            <h1 className="font-display font-light text-5xl md:text-7xl lg:text-8xl mb-8 tracking-tight">Festivals</h1>
            <p className="font-sans font-light text-lg text-muted-foreground max-w-2xl leading-relaxed">
              Annual celebrations marking the appearance and pastimes of the Lord and His pure devotees.
            </p>
          </div>
          
          <div className="flex items-start gap-4 p-6 shadow-card max-w-sm">
            <Info className="w-4 h-4 shrink-0 text-primary mt-1" strokeWidth={1.5} />
            <p className="font-sans font-light text-[12px] leading-relaxed text-muted-foreground">
              Festival dates follow the Vaishnava lunar calendar and vary by location and year.
            </p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-24">
            {[1, 2, 3, 4, 5, 6, 7, 8].map(i => (
              <div key={i} className="shadow-card">
                <Skeleton className="h-64 w-full rounded-none bg-muted/50" />
                <div className="p-8">
                  <Skeleton className="h-8 w-3/4 mb-4 bg-muted/50" />
                  <Skeleton className="h-4 w-full mb-3 bg-muted/50" />
                  <Skeleton className="h-4 w-5/6 bg-muted/50" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-24">
            {sortedFestivals.map(festival => (
              <Link 
                key={festival.id} 
                href={`/festivals/${festival.slug}`}
                className="group flex flex-col shadow-card bg-card transition-all duration-[700ms] ease-[cubic-bezier(0.25,0.1,0.25,1)]"
                style={{ transition: "box-shadow 700ms cubic-bezier(0.25,0.1,0.25,1), transform 700ms cubic-bezier(0.25,0.1,0.25,1)" }}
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
                <div className="h-64 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent z-10" />
                  <img 
                    src={festival.heroImage} 
                    alt={festival.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] filter brightness-90 grayscale-[30%] group-hover:grayscale-0"
                  />
                  <div className="absolute bottom-6 left-6 z-20">
                    <span className="font-sans font-light text-[10px] tracking-[0.2em] uppercase text-primary">
                      {festival.lunarDateNote}
                    </span>
                  </div>
                </div>
                <div className="p-8 flex flex-col flex-grow bg-card">
                  <h3 className="font-display italic text-3xl mb-4 group-hover:text-primary transition-colors duration-[600ms] font-light">
                    {festival.name}
                  </h3>
                  <p className="font-sans font-light text-[13px] text-muted-foreground leading-relaxed mb-8 flex-grow">
                    {festival.shortDescription}
                  </p>
                  <div className="flex items-center font-sans font-light text-[11px] tracking-widest uppercase text-foreground/60 group-hover:text-primary transition-colors duration-[600ms] mt-auto">
                    View Details <ArrowRight className="w-4 h-4 ml-3 transition-transform duration-[600ms] group-hover:translate-x-2" strokeWidth={1} />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Lunar Timing Reference Strip */}
        <div className="shadow-card p-10 md:p-16 bg-card">
          <h3 className="font-display text-4xl mb-12 pb-6 font-light text-foreground/80">Annual Timing Reference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-6">
            {sortedFestivals.map(festival => (
              <div key={`ref-${festival.id}`} className="py-3 flex justify-between items-baseline group">
                <span className="font-display text-xl font-light text-foreground group-hover:text-primary transition-colors duration-[600ms]">{festival.name}</span>
                <span className="font-sans font-light text-[11px] tracking-wider text-muted-foreground">{festival.lunarDateNote}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}