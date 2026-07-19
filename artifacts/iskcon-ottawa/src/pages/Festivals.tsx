import { useFestivals } from "@/hooks/use-data";
import { Link } from "wouter";
import { Skeleton } from "@/components/ui/skeleton";
import { ArrowRight, Info } from "lucide-react";

export default function Festivals() {
  const { data: festivals, isLoading } = useFestivals();

  const sortedFestivals = festivals ? [...festivals].sort((a, b) => a.gridOrder - b.gridOrder) : [];

  return (
    <div className="w-full bg-muted/20 min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20">
        <div className="mb-12 border-b border-border pb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="h-[2px] w-8 bg-[var(--color-section-festivals)]"></div>
              <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">The Vaishnava Calendar</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl mb-4">Festivals</h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Annual celebrations marking the appearance and pastimes of the Lord and His pure devotees.
            </p>
          </div>
          
          <div className="flex items-start gap-3 bg-card border border-border p-4 max-w-xs text-sm text-muted-foreground">
            <Info className="w-5 h-5 shrink-0 text-[var(--color-section-festivals)]" />
            <p>Festival dates follow the Vaishnava lunar calendar and vary by location and year.</p>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map(i => (
              <div key={i} className="bg-card border border-border overflow-hidden">
                <Skeleton className="h-48 w-full rounded-none" />
                <div className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-16">
            {sortedFestivals.map(festival => (
              <Link 
                key={festival.id} 
                href={`/festivals/${festival.slug}`}
                className="group bg-background border border-border overflow-hidden flex flex-col hover:border-[var(--color-section-festivals)]/50 hover:shadow-sm transition-all"
              >
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={festival.heroImage} 
                    alt={festival.name} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out filter brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-6 flex flex-col flex-grow">
                  <h3 className="font-serif text-2xl mb-3 group-hover:text-[var(--color-section-festivals)] transition-colors">
                    {festival.name}
                  </h3>
                  <p className="text-sm text-foreground/80 mb-6 flex-grow">
                    {festival.shortDescription}
                  </p>
                  <div className="flex items-center text-[var(--color-section-festivals)] text-sm font-medium mt-auto">
                    View Details <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}

        {/* Lunar Timing Reference Strip */}
        <div className="bg-card border border-border p-6 md:p-10">
          <h3 className="font-serif text-2xl mb-6 border-b border-border pb-4">Annual Timing Reference</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-4">
            {sortedFestivals.map(festival => (
              <div key={`ref-${festival.id}`} className="py-2 border-b border-border/30 last:border-0 md:last:border-b">
                <div className="font-medium text-foreground mb-1">{festival.name}</div>
                <div className="text-xs text-muted-foreground">{festival.lunarDateNote}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
