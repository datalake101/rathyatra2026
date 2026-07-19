import { useDisciples } from "@/hooks/use-data";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Globe2, MessageSquare, Quote, User, Users } from "lucide-react";

export default function Prabhupada() {
  const { data: disciples, isLoading } = useDisciples();

  // Filter for founder and disciples
  const founder = disciples?.find(d => d.category === "founder");
  const seniorDisciples = disciples?.filter(d => d.category === "senior-disciple").slice(0, 6) || [];

  return (
    <div className="w-full">
      {/* Header */}
      <div className="bg-muted border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 text-center">
          <div className="flex justify-center items-center gap-3 mb-6">
            <div className="h-[2px] w-8 bg-[var(--color-section-prabhupada)]"></div>
            <span className="text-sm font-medium uppercase tracking-widest text-[var(--color-section-prabhupada)]">Founder-Acharya</span>
            <div className="h-[2px] w-8 bg-[var(--color-section-prabhupada)]"></div>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">His Divine Grace<br/>A.C. Bhaktivedanta Swami Prabhupada</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The pure devotee who brought the timeless wisdom of Krishna consciousness from India to the world.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        {/* The 9 Tiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          <Tile title="His Life" desc="From Calcutta to New York and beyond." icon={<User />} id="his-life" />
          <Tile title="His Mission" desc="The founding of ISKCON in 1966." icon={<Globe2 />} id="his-mission" />
          <Tile title="His Books" desc="The authoritative Bhaktivedanta purports." icon={<BookOpen />} id="his-books" />
          
          <Tile title="His Disciples" desc="Pioneers of the worldwide movement." icon={<Users />} id="his-disciples" />
          <Tile title="His Travels" desc="Circling the globe fourteen times." icon={<Globe2 />} id="his-travels" />
          <Tile title="Guru-Parampara" desc="The unbroken disciplic succession." icon={<Users />} id="guru-parampara" />
          
          <Tile title="Teachings & Quotes" desc="Essential philosophical instructions." icon={<Quote />} id="teachings" />
          <Tile title="Audio Archive" desc="Lectures, kirtans, and conversations." icon={<MessageSquare />} id="archive" />
          <Tile title="Correspondence" desc="Thousands of letters of personal guidance." icon={<MessageSquare />} id="letters" />
        </div>

        {/* Editorial Intro */}
        <div id="his-life" className="scroll-mt-32 max-w-3xl mx-auto mb-32">
          {isLoading && !founder ? (
            <div className="space-y-4">
              <Skeleton className="w-full h-8" />
              <Skeleton className="w-full h-32" />
              <Skeleton className="w-full h-32" />
            </div>
          ) : founder ? (
            <div className="prose prose-stone dark:prose-invert max-w-none prose-p:leading-relaxed prose-p:text-foreground/80">
              <img 
                src={founder.photo} 
                alt={founder.fullName} 
                className="w-full h-auto aspect-[16/9] object-cover object-top mb-12"
              />
              <h2 className="font-serif text-3xl mb-8">A Lifetime of Preparation</h2>
              <p>
                {founder.shortBio}
              </p>
              <p>
                When he arrived by freighter in New York City in 1965, he was 69 years old, had practically no money, and knew no one. Yet within twelve years, before his passing in 1977, he had established a worldwide confederation of more than one hundred ashrams, schools, temples, institutes, and farm communities.
              </p>
              <p>
                His most significant contribution, however, is his books. Highly respected by the academic community for their authoritativeness, depth, and clarity, they are used as standard textbooks in numerous college courses. His writings have been translated into over eighty languages.
              </p>
            </div>
          ) : null}
        </div>

        {/* Disciples Grid */}
        <div id="his-disciples" className="scroll-mt-32 pt-16 border-t border-border">
          <h2 className="font-serif text-3xl mb-4 text-center">Senior Disciples & Leaders</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Those who took up the mission and expanded it, dedicating their lives to fulfilling the order of their spiritual master.
          </p>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="border border-border p-6 bg-card">
                  <Skeleton className="w-20 h-20 rounded-full mb-4" />
                  <Skeleton className="h-6 w-2/3 mb-2" />
                  <Skeleton className="h-4 w-1/2 mb-4" />
                  <Skeleton className="h-20 w-full" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {seniorDisciples.map(disciple => (
                <div key={disciple.id} className="border border-border p-6 bg-card hover:border-[var(--color-section-prabhupada)]/30 transition-colors flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <img 
                      src={disciple.photo} 
                      alt={disciple.name}
                      className="w-16 h-16 rounded-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500"
                    />
                    <div>
                      <h3 className="font-serif text-lg leading-tight mb-1">{disciple.name}</h3>
                      <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{disciple.role}</div>
                    </div>
                  </div>
                  <p className="text-sm text-foreground/80 mb-4 flex-grow">{disciple.shortBio}</p>
                  <div className="text-xs text-[var(--color-section-prabhupada)] mt-auto pt-4 border-t border-border/50">
                    Serving in: {disciple.region}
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
      className="group block bg-background border border-border p-6 hover:border-[var(--color-section-prabhupada)] transition-colors"
    >
      <div className="mb-4 text-muted-foreground group-hover:text-[var(--color-section-prabhupada)] transition-colors">
        {icon}
      </div>
      <h3 className="font-serif text-xl mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </a>
  );
}
