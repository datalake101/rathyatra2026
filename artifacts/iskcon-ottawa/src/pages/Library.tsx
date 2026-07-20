import { useBooks } from "@/hooks/use-data";
import { useState, useMemo } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { BookOpen, FileText, Headphones } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type CategoryFilter = "all" | "core-scriptures" | "practical-philosophy" | "life-and-story" | "study-and-reflection";
type FormatFilter = "all" | "physical" | "pdf" | "audiobook";
type LevelFilter = "all" | "introductory" | "intermediate" | "advanced";

export default function Library() {
  const { data: books, isLoading } = useBooks();
  
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>("all");
  const [formatFilter, setFormatFilter] = useState<FormatFilter>("all");
  const [levelFilter, setLevelFilter] = useState<LevelFilter>("all");

  const filteredBooks = useMemo(() => {
    if (!books) return [];
    return books.filter(book => {
      const matchCategory = categoryFilter === "all" || book.column === categoryFilter;
      const matchFormat = formatFilter === "all" || book.format.includes(formatFilter);
      const matchLevel = levelFilter === "all" || book.readingLevel === levelFilter;
      return matchCategory && matchFormat && matchLevel;
    });
  }, [books, categoryFilter, formatFilter, levelFilter]);

  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32">
      <div className="mb-20 pb-16">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-primary"></div>
          <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">The Bhaktivedanta Archives</span>
        </div>
        <h1 className="font-display font-light text-5xl md:text-7xl lg:text-8xl mb-8 tracking-tight">Library</h1>
        <p className="font-sans font-light text-lg text-muted-foreground max-w-3xl leading-relaxed">
          The complete works of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada and other essential Vaishnava literature.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 items-start">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-32 space-y-12">
          <div>
            <h3 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-foreground/50 mb-6">Collection</h3>
            <div className="flex flex-col space-y-1">
              <FilterBtn active={categoryFilter === "all"} onClick={() => setCategoryFilter("all")}>All Books</FilterBtn>
              <FilterBtn active={categoryFilter === "core-scriptures"} onClick={() => setCategoryFilter("core-scriptures")}>Core Scriptures</FilterBtn>
              <FilterBtn active={categoryFilter === "practical-philosophy"} onClick={() => setCategoryFilter("practical-philosophy")}>Practical Philosophy</FilterBtn>
              <FilterBtn active={categoryFilter === "life-and-story"} onClick={() => setCategoryFilter("life-and-story")}>Life & Story</FilterBtn>
              <FilterBtn active={categoryFilter === "study-and-reflection"} onClick={() => setCategoryFilter("study-and-reflection")}>Study & Reflection</FilterBtn>
            </div>
          </div>

          <div>
            <h3 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-foreground/50 mb-6">Format</h3>
            <div className="flex flex-col space-y-1">
              <FilterBtn active={formatFilter === "all"} onClick={() => setFormatFilter("all")}>Any Format</FilterBtn>
              <FilterBtn active={formatFilter === "physical"} onClick={() => setFormatFilter("physical")}>Physical Book</FilterBtn>
              <FilterBtn active={formatFilter === "pdf"} onClick={() => setFormatFilter("pdf")}>PDF Download</FilterBtn>
              <FilterBtn active={formatFilter === "audiobook"} onClick={() => setFormatFilter("audiobook")}>Audiobook</FilterBtn>
            </div>
          </div>

          <div>
            <h3 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-foreground/50 mb-6">Reading Level</h3>
            <div className="flex flex-col space-y-1">
              <FilterBtn active={levelFilter === "all"} onClick={() => setLevelFilter("all")}>Any Level</FilterBtn>
              <FilterBtn active={levelFilter === "introductory"} onClick={() => setLevelFilter("introductory")}>Introductory</FilterBtn>
              <FilterBtn active={levelFilter === "intermediate"} onClick={() => setLevelFilter("intermediate")}>Intermediate</FilterBtn>
              <FilterBtn active={levelFilter === "advanced"} onClick={() => setLevelFilter("advanced")}>Advanced</FilterBtn>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 w-full min-h-[500px]">
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-12">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="flex gap-6">
                  <Skeleton className="w-28 h-40 shrink-0 bg-muted/50 rounded-none" />
                  <div className="flex-1 space-y-4 py-2">
                    <Skeleton className="h-6 w-full bg-muted/50" />
                    <Skeleton className="h-4 w-2/3 bg-muted/50" />
                    <Skeleton className="h-4 w-1/2 mt-6 bg-muted/50" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="py-32 text-center shadow-card bg-card/30">
              <BookOpen className="w-10 h-10 mx-auto text-muted-foreground/30 mb-6" strokeWidth={1} />
              <h3 className="font-display italic text-2xl font-light mb-3">No books found</h3>
              <p className="font-sans font-light text-[13px] text-muted-foreground">Try adjusting your filters to see more results.</p>
              <button 
                onClick={() => { setCategoryFilter("all"); setFormatFilter("all"); setLevelFilter("all"); }}
                className="mt-8 font-sans font-light text-[11px] tracking-widest uppercase text-primary border-b border-primary/30 hover:border-primary pb-1 transition-colors duration-[600ms]"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-12 gap-y-16">
              <AnimatePresence mode="popLayout">
                {filteredBooks.map(book => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                    key={book.id} 
                    className="flex gap-6 group bg-card shadow-card cursor-pointer transition-all duration-[700ms] ease-[cubic-bezier(0.25,0.1,0.25,1)] p-4"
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
                    <div className="w-28 shrink-0 relative shadow-card">
                      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-background/10 to-transparent opacity-60 mix-blend-multiply group-hover:opacity-20 transition-opacity duration-[600ms] z-10" />
                      <img 
                        src={book.coverImage} 
                        alt={`Cover of ${book.title}`} 
                        className="w-full h-auto object-cover aspect-[2/3] filter brightness-90 grayscale-[20%] group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-[600ms]"
                      />
                    </div>
                    <div className="flex flex-col">
                      <div className="mb-2 font-sans font-extralight text-[10px] uppercase tracking-[0.2em] text-primary">
                        {book.category}
                      </div>
                      <h3 className="font-display italic text-2xl leading-tight font-light mb-2 group-hover:text-primary transition-colors duration-[600ms]">
                        {book.title}
                      </h3>
                      <p className="font-sans font-light text-[12px] text-muted-foreground mb-4">{book.author}</p>
                      
                      <p className="font-sans font-light text-[13px] leading-relaxed text-foreground/60 line-clamp-3 mb-6 flex-grow">
                        {book.description}
                      </p>
                      
                      <div className="flex flex-wrap items-center gap-3 mt-auto">
                        <LevelBadge level={book.readingLevel} />
                        <div className="flex gap-2 ml-auto text-muted-foreground/60">
                          {book.format.includes("physical") && <BookOpen className="w-4 h-4" strokeWidth={1.5} />}
                          {book.format.includes("pdf") && <FileText className="w-4 h-4" strokeWidth={1.5} />}
                          {book.format.includes("audiobook") && <Headphones className="w-4 h-4" strokeWidth={1.5} />}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

function FilterBtn({ children, active, onClick }: { children: React.ReactNode, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`text-left font-sans font-light text-[13px] tracking-wide py-2 pl-4 transition-colors duration-[600ms] ${
        active 
          ? "text-primary bg-card/50 shadow-card" 
          : "text-muted-foreground hover:text-foreground hover:bg-card/20"
      }`}
    >
      {children}
    </button>
  );
}

function LevelBadge({ level }: { level: string }) {
  return (
    <span className="font-sans font-light text-[10px] uppercase tracking-[0.2em] text-foreground/50 px-2 py-1 shadow-input">
      {level}
    </span>
  );
}