import { useDisciples } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Globe2, MessageSquare, Quote, User, Users } from "lucide-react";

export default function Prabhupada() {
  const { data: disciples, isLoading } = useDisciples();

  const founder = disciples?.find(d => d.category === "founder");
  const seniorDisciples = disciples?.filter(d => d.category === "senior-disciple").slice(0, 6) || [];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-card">
        <div className="max-w-7xl mx-auto px-6 py-24 md:py-40 text-center">
          <div className="flex justify-center items-center gap-4 mb-10">
            <div className="h-[1px] w-12 bg-primary"></div>
            <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">Founder-Acharya</span>
            <div className="h-[1px] w-12 bg-primary"></div>
          </div>
          <h1 className="font-display font-light text-5xl md:text-7xl lg:text-8xl mb-10 tracking-tight leading-[1.1]">
            His Divine Grace<br/>
            <span className="italic">A.C. Bhaktivedanta Swami Prabhupada</span>
          </h1>
          <p className="font-sans font-light text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            The pure devotee who brought the timeless wisdom of Krishna consciousness from India to the world.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-20 md:py-32">
        {/* The 9 Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-32">
          <Tile title="His Life" desc="From Calcutta to New York and beyond." icon={<User strokeWidth={1} />} id="his-life" />
          <Tile title="His Mission" desc="The founding of ISKCON in 1966." icon={<Globe2 strokeWidth={1} />} id="his-mission" />
          <Tile title="His Books" desc="The authoritative Bhaktivedanta purports." icon={<BookOpen strokeWidth={1} />} id="his-books" />
          
          <Tile title="His Disciples" desc="Pioneers of the worldwide movement." icon={<Users strokeWidth={1} />} id="his-disciples" />
          <Tile title="His Travels" desc="Circling the globe fourteen times." icon={<Globe2 strokeWidth={1} />} id="his-travels" />
          <Tile title="Guru-Parampara" desc="The unbroken disciplic succession." icon={<Users strokeWidth={1} />} id="guru-parampara" />
          
          <Tile title="Teachings & Quotes" desc="Essential philosophical instructions." icon={<Quote strokeWidth={1} />} id="teachings" />
          <Tile title="Audio Archive" desc="Lectures, kirtans, and conversations." icon={<MessageSquare strokeWidth={1} />} id="archive" />
          <Tile title="Correspondence" desc="Thousands of letters of personal guidance." icon={<MessageSquare strokeWidth={1} />} id="letters" />
        </div>

        {/* Editorial Intro */}
        <div id="his-life" className="scroll-mt-40 max-w-4xl mx-auto mb-40">
          {isLoading && !founder ? (
            <div className="space-y-6">
              <Skeleton className="w-full h-12 bg-muted/50" />
              <Skeleton className="w-full h-[400px] bg-muted/50" />
              <Skeleton className="w-full h-32 bg-muted/50" />
            </div>
          ) : founder ? (
            <div className="font-sans font-light text-[17px] leading-[2.2] text-foreground/80 space-y-10">
              <div className="relative mb-16 shadow-card p-3 bg-card">
                <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent z-10 mix-blend-multiply pointer-events-none" />
                <img 
                  src={founder.photo} 
                  alt={founder.fullName} 
                  className="w-full h-auto aspect-[16/9] object-cover object-top filter grayscale-[30%] sepia-[10%] contrast-[1.1]"
                />
              </div>
              <h2 className="font-display italic text-5xl font-light mb-12 text-foreground text-center">A Lifetime of Preparation</h2>
              <p className="text-xl leading-[1.8] text-foreground/90 font-display italic text-center max-w-3xl mx-auto mb-16">
                {founder.shortBio}
              </p>
              <div className="max-w-3xl mx-auto space-y-8">
                <p>
                  When he arrived by freighter in New York City in 1965, he was 69 years old, had practically no money, and knew no one. Yet within twelve years, before his passing in 1977, he had established a worldwide confederation of more than one hundred ashrams, schools, temples, institutes, and farm communities.
                </p>
                <p>
                  His most significant contribution, however, is his books. Highly respected by the academic community for their authoritativeness, depth, and clarity, they are used as standard textbooks in numerous college courses. His writings have been translated into over eighty languages.
                </p>
              </div>
            </div>
          ) : null}
        </div>

        {/* Disciples Grid */}
        <div id="his-disciples" className="scroll-mt-40 pt-24">
          <h2 className="font-display font-light text-5xl mb-8 text-center">Senior Disciples & Leaders</h2>
          <p className="text-center text-muted-foreground font-sans font-light text-lg mb-20 max-w-2xl mx-auto leading-relaxed">
            Those who took up the mission and expanded it, dedicating their lives to fulfilling the order of their spiritual master.
          </p>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="shadow-card p-10 bg-card">
                  <Skeleton className="w-24 h-24 rounded-full mb-8 bg-muted/50" />
                  <Skeleton className="h-8 w-2/3 mb-4 bg-muted/50" />
                  <Skeleton className="h-4 w-full bg-muted/50" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
              {seniorDisciples.map(disciple => (
                <div 
                  key={disciple.id} 
                  className="group shadow-card p-10 bg-card transition-all duration-[700ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] flex flex-col items-center text-center"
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
                  <div className="w-32 h-32 rounded-full overflow-hidden shadow-input p-1 mb-8 group-hover:shadow-card transition-all duration-[600ms]">
                    <img 
                      src={disciple.photo} 
                      alt={disciple.name}
                      className="w-full h-full rounded-full object-cover filter grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-[1000ms] ease-[cubic-bezier(0.76,0,0.24,1)]"
                    />
                  </div>
                  <h3 className="font-display italic text-3xl font-light mb-3 group-hover:text-primary transition-colors duration-[600ms]">{disciple.name}</h3>
                  <div className="font-sans font-light text-[10px] tracking-[0.2em] text-primary uppercase mb-6">{disciple.role}</div>
                  <p className="font-sans font-light text-[13px] leading-relaxed text-foreground/70 mb-8 flex-grow">{disciple.shortBio}</p>
                  <div className="font-sans font-light text-[11px] tracking-widest text-muted-foreground uppercase pt-6 w-full mt-auto">
                    Region: <span className="text-foreground/80">{disciple.region}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Tile({ title, desc, icon, id }: { title: string, desc: string, icon: React.ReactNode, id: string }) {
  const scrollTo = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <a 
      href={`#${id}`}
      onClick={scrollTo}
      className="group flex flex-col items-start shadow-card p-10 bg-card hover:bg-background transition-all duration-[700ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] cursor-pointer"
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
      <div className="mb-8 w-12 h-12 flex items-center justify-center shadow-input rounded-full text-foreground/50 group-hover:text-primary transition-all duration-[600ms]">
        {icon}
      </div>
      <h3 className="font-display italic text-3xl font-light mb-4 group-hover:text-primary transition-colors duration-[600ms]">{title}</h3>
      <p className="font-sans font-light text-[13px] leading-relaxed text-muted-foreground">{desc}</p>
    </a>
  );
}