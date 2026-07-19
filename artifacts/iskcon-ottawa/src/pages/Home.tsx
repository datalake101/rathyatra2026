import { Link } from "wouter";
import { ArrowRight, Book, Calendar, Camera, ShoppingBag, User } from "lucide-react";
import { useFestivals } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: festivals, isLoading: isFestivalsLoading } = useFestivals();
  
  // Sort festivals by gridOrder and take the first 3 for the "upcoming" section
  const upcomingFestivals = festivals ? [...festivals].sort((a, b) => a.gridOrder - b.gridOrder).slice(0, 3) : [];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[70vh] min-h-[500px] w-full flex items-center justify-center overflow-hidden bg-foreground">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1543039625-14a2946f3338?w=2000&q=80&fit=crop" 
            alt="ISKCON Temple Altar" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent mix-blend-multiply" />
        </div>
        
        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto flex flex-col items-center">
          <h1 className="text-4xl md:text-6xl lg:text-7xl text-white font-medium mb-6 drop-shadow-md">
            A sanctuary for spiritual discovery.
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl font-sans font-light drop-shadow-sm">
            Dedicated to the study, practice, and dissemination of the timeless wisdom of Krishna consciousness.
          </p>
        </div>
      </section>

      {/* Main Entry Cards Grid */}
      <section className="py-20 md:py-32 px-6 max-w-7xl mx-auto -mt-16 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-10">
          
          <EntryCard 
            title="Srila Prabhupada" 
            desc="The Founder-Acharya, his life, and his mission."
            image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80&fit=crop"
            href="/prabhupada"
            icon={<User className="w-6 h-6" />}
            colorClass="border-t-[var(--color-section-prabhupada)]"
          />
          
          <EntryCard 
            title="Library" 
            desc="A complete catalogue of essential Vedic literature."
            image="https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80&fit=crop"
            href="/library"
            icon={<Book className="w-6 h-6" />}
            colorClass="border-t-[var(--color-section-library)]"
          />
          
          <EntryCard 
            title="Festivals" 
            desc="The Vaishnava calendar of celebrations."
            image="https://images.unsplash.com/photo-1567531990797-efdab4d61e5a?w=800&q=80&fit=crop"
            href="/festivals"
            icon={<Calendar className="w-6 h-6" />}
            colorClass="border-t-[var(--color-section-festivals)]"
          />
          
          <EntryCard 
            title="Gallery" 
            desc="Photography and video from temple life."
            image="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=800&q=80&fit=crop"
            href="/gallery"
            icon={<Camera className="w-6 h-6" />}
            colorClass="border-t-[var(--color-section-gallery)]"
          />
          
          <EntryCard 
            title="Shop" 
            desc="Books, apparel, and devotional items."
            image="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=800&q=80&fit=crop"
            href="/shop"
            icon={<ShoppingBag className="w-6 h-6" />}
            colorClass="border-t-[var(--color-section-shop)]"
          />
          
          <div className="bg-card border border-border flex flex-col items-center justify-center p-8 text-center hover:bg-muted/30 transition-colors">
            <h3 className="font-serif text-2xl mb-4">Visit Us</h3>
            <p className="text-muted-foreground text-sm mb-6 max-w-[250px]">
              Open daily for darshan, with special programs every Sunday afternoon.
            </p>
            <div className="text-sm font-medium">
              212 Somerset St E<br/>Ottawa, ON K1N 6V4
            </div>
          </div>
          
        </div>
      </section>

      {/* Upcoming Festivals Strip */}
      <section className="bg-card border-y border-border py-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="font-serif text-3xl mb-2">This month at ISKCON</h2>
              <p className="text-muted-foreground">Upcoming observances on the Vaishnava calendar.</p>
            </div>
            <Link href="/festivals" className="text-sm font-medium text-primary hover:underline underline-offset-4 flex items-center">
              View all festivals <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </div>

          {isFestivalsLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="border border-border p-6 bg-background">
                  <Skeleton className="h-6 w-3/4 mb-3" />
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-5/6 mb-6" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {upcomingFestivals.map(festival => (
                <Link key={festival.id} href={`/festivals/${festival.slug}`} className="group border border-border p-6 bg-background hover:border-primary/40 hover:shadow-sm transition-all flex flex-col h-full">
                  <h3 className="font-serif text-xl mb-3 group-hover:text-primary transition-colors">{festival.name}</h3>
                  <p className="text-sm text-foreground/80 mb-6 flex-grow">{festival.shortDescription}</p>
                  <div className="text-xs text-muted-foreground font-medium uppercase tracking-wider border-t border-border/50 pt-4 mt-auto">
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

function EntryCard({ title, desc, image, href, icon, colorClass }: { title: string, desc: string, image: string, href: string, icon: React.ReactNode, colorClass: string }) {
  return (
    <Link href={href} className={`group block bg-background border border-border border-t-4 ${colorClass} overflow-hidden hover:shadow-md transition-all duration-300`}>
      <div className="relative h-48 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover filter brightness-95 group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-muted-foreground group-hover:text-primary transition-colors">
            {icon}
          </div>
          <h2 className="font-serif text-2xl group-hover:text-primary transition-colors">{title}</h2>
        </div>
        <p className="text-muted-foreground text-sm">{desc}</p>
      </div>
    </Link>
  );
}
