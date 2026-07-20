import { Link, useLocation } from "wouter";
import { ArrowRight, Book, CalendarDays, Camera, ShoppingBag, User } from "lucide-react";
import { useFestivals } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { motion } from "framer-motion";

export default function Home() {
  const { data: festivals, isLoading: isFestivalsLoading } = useFestivals();
  
  const upcomingFestivals = festivals ? [...festivals].sort((a, b) => a.gridOrder - b.gridOrder).slice(0, 3) : [];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[100dvh] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-background" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(191,154,63,0.04)_0%,transparent_70%)]" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center w-full px-6">
          <img
            src={`${import.meta.env.BASE_URL}iskcon-lotus.svg`}
            alt="ISKCON Lotus"
            className="h-[200px] w-auto mb-10"
            style={{ 
              filter: 'brightness(0) invert(1) drop-shadow(0 0 40px rgba(191,154,63,0.3))', 
              opacity: 0.9 
            }}
          />
          
          <motion.h1 
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.4, ease: [0.76, 0, 0.24, 1], delay: 0.3 }}
            className="font-display italic text-6xl md:text-8xl font-light text-foreground text-center mb-8 tracking-tight"
          >
            The Eternal Path
          </motion.h1>
          
          <div className="w-16 h-[1px] bg-primary mb-8"></div>
          
          <p className="font-sans font-extralight text-[14px] tracking-[0.25em] uppercase text-foreground/80 text-center mb-12">
            ISKCON Ottawa · International Society for Krishna Consciousness
          </p>

          <Link href="/prabhupada" className="group relative inline-flex items-center justify-center">
            <span className="font-sans font-light text-[13px] tracking-widest uppercase text-foreground transition-colors duration-[600ms] group-hover:text-primary pb-2">
              Explore
            </span>
            <span className="absolute bottom-0 left-0 w-full h-[1px] bg-border transition-all duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:bg-primary"></span>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-primary transition-all duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:w-full"></span>
          </Link>
        </div>
      </section>

      {/* Section Entry Cards (Editorial List) */}
      <section className="w-full bg-background">
        <div className="flex flex-col">
          <EntryRow 
            number="01"
            title="Srila Prabhupada" 
            desc="The Founder-Acharya."
            href="/prabhupada"
          />
          <EntryRow 
            number="02"
            title="Library" 
            desc="Vedic literature."
            href="/library"
          />
          <EntryRow 
            number="03"
            title="Festivals" 
            desc="Vaishnava calendar."
            href="/festivals"
          />
          <EntryRow 
            number="04"
            title="Gallery" 
            desc="Photography & video."
            href="/gallery"
          />
          <EntryRow 
            number="05"
            title="Shop" 
            desc="Devotional items."
            href="/shop"
          />
          <EntryRow 
            number="06"
            title="Visit Us" 
            desc="212 Somerset St E."
            href="/contact"
          />
        </div>
      </section>

      {/* "This Month" Festival Strip */}
      <section className="w-full bg-card pt-20 pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12">
            <span className="font-sans font-extralight text-[10px] tracking-[0.3em] uppercase text-foreground">THIS MONTH</span>
          </div>

          {isFestivalsLoading ? (
            <div className="flex flex-col md:flex-row w-full shadow-card">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex-1 p-8 md:p-12">
                  <Skeleton className="h-8 w-2/3 mb-4" />
                  <Skeleton className="h-4 w-1/3" />
                </div>
              ))}
            </div>
          ) : (
            <div className="flex flex-col md:flex-row w-full shadow-card">
              {upcomingFestivals.map(festival => (
                <Link 
                  key={festival.id} 
                  href={`/festivals/${festival.slug}`} 
                  className="group flex-1 p-8 md:p-12 hover:bg-background transition-all duration-[600ms]"
                >
                  <h3 className="font-display font-light text-3xl md:text-4xl mb-4 text-foreground group-hover:text-primary transition-colors duration-[600ms]">
                    {festival.name}
                  </h3>
                  <div className="font-sans font-extralight text-[11px] text-muted-foreground uppercase tracking-widest">
                    {festival.lunarDateNote}
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function EntryRow({ number, title, desc, href }: { number: string, title: string, desc: string, href: string }) {
  return (
    <Link 
      href={href} 
      className="group block w-full transition-all duration-[700ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] cursor-pointer"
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
      <div className="max-w-7xl mx-auto px-6 py-10 md:py-16 flex flex-col md:flex-row items-start md:items-center justify-between">
        
        <div className="flex items-center gap-12 md:gap-24 w-full md:w-auto mb-4 md:mb-0">
          <span className="font-sans font-extralight text-[12px] text-primary w-8 shrink-0">
            {number}
          </span>
          <h2 className="font-display italic text-4xl md:text-5xl font-light text-foreground group-hover:text-primary transition-colors duration-[600ms]">
            {title}
          </h2>
        </div>

        <div className="flex items-center justify-between w-full md:w-auto md:gap-24 pl-20 md:pl-0">
          <span className="font-sans font-extralight text-[13px] text-muted-foreground w-48 shrink-0 group-hover:text-foreground/80 transition-colors duration-[600ms]">
            {desc}
          </span>
          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-all duration-[600ms] transform group-hover:translate-x-2" />
        </div>
        
      </div>
    </Link>
  );
}