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
    <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20">
      <div className="mb-12 border-b border-border pb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-[2px] w-8 bg-[var(--color-section-library)]"></div>
          <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">The Bhaktivedanta Archives</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">Library</h1>
        <p className="text-lg text-muted-foreground max-w-3xl">
          The complete works of His Divine Grace A.C. Bhaktivedanta Swami Prabhupada and other essential Vaishnava literature.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-12 items-start">
        {/* Sidebar Filters */}
        <aside className="w-full lg:w-64 shrink-0 lg:sticky lg:top-24 space-y-8">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Collection</h3>
            <div className="flex flex-col space-y-2">
              <FilterBtn active={categoryFilter === "all"} onClick={() => setCategoryFilter("all")}>All Books</FilterBtn>
              <FilterBtn active={categoryFilter === "core-scriptures"} onClick={() => setCategoryFilter("core-scriptures")}>Core Scriptures</FilterBtn>
              <FilterBtn active={categoryFilter === "practical-philosophy"} onClick={() => setCategoryFilter("practical-philosophy")}>Practical Philosophy</FilterBtn>
              <FilterBtn active={categoryFilter === "life-and-story"} onClick={() => setCategoryFilter("life-and-story")}>Life & Story</FilterBtn>
              <FilterBtn active={categoryFilter === "study-and-reflection"} onClick={() => setCategoryFilter("study-and-reflection")}>Study & Reflection</FilterBtn>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Format</h3>
            <div className="flex flex-col space-y-2">
              <FilterBtn active={formatFilter === "all"} onClick={() => setFormatFilter("all")}>Any Format</FilterBtn>
              <FilterBtn active={formatFilter === "physical"} onClick={() => setFormatFilter("physical")}>Physical Book</FilterBtn>
              <FilterBtn active={formatFilter === "pdf"} onClick={() => setFormatFilter("pdf")}>PDF Download</FilterBtn>
              <FilterBtn active={formatFilter === "audiobook"} onClick={() => setFormatFilter("audiobook")}>Audiobook</FilterBtn>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-foreground mb-4">Reading Level</h3>
            <div className="flex flex-col space-y-2">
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
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="flex gap-4">
                  <Skeleton className="w-24 h-36 shrink-0" />
                  <div className="flex-1 space-y-3 py-2">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                    <Skeleton className="h-3 w-1/2 mt-4" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredBooks.length === 0 ? (
            <div className="py-20 text-center border border-border border-dashed bg-card/50">
              <BookOpen className="w-12 h-12 mx-auto text-muted-foreground/30 mb-4" />
              <h3 className="font-serif text-xl mb-2">No books found</h3>
              <p className="text-muted-foreground text-sm">Try adjusting your filters to see more results.</p>
              <button 
                onClick={() => { setCategoryFilter("all"); setFormatFilter("all"); setLevelFilter("all"); }}
                className="mt-6 text-sm font-medium text-primary hover:underline"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
              <AnimatePresence mode="popLayout">
                {filteredBooks.map(book => (
                  <motion.div 
                    layout
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    key={book.id} 
                    className="flex gap-5 group"
                  >
                    <div className="w-28 shrink-0 shadow-sm border border-border/50 group-hover:shadow-md transition-shadow">
                      <img 
                        src={book.coverImage} 
                        alt={`Cover of ${book.title}`} 
                        className="w-full h-auto object-cover aspect-[2/3]"
                      />
                    </div>
                    <div className="flex flex-col">
                      <div className="mb-1 text-[10px] uppercase tracking-widest text-[var(--color-section-library)] font-semibold">
                        {book.category}
                      </div>
                      <h3 className="font-serif text-lg leading-tight mb-1 group-hover:text-primary transition-colors">
                        {book.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mb-3">{book.author}</p>
                      
                      <p className="text-sm text-foreground/80 line-clamp-3 mb-4 flex-grow">
                        {book.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mt-auto">
                        <LevelBadge level={book.readingLevel} />
                        <div className="flex gap-1 ml-auto text-muted-foreground">
                          {book.format.includes("physical") && <BookOpen className="w-4 h-4" aria-label="Physical book available" />}
                          {book.format.includes("pdf") && <FileText className="w-4 h-4" aria-label="PDF available" />}
                          {book.format.includes("audiobook") && <Headphones className="w-4 h-4" aria-label="Audiobook available" />}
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
      className={`text-left text-sm py-1.5 px-3 -mx-3 rounded transition-colors ${
        active 
          ? "bg-muted text-foreground font-medium" 
          : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
      }`}
    >
      {children}
    </button>
  );
}

function LevelBadge({ level }: { level: string }) {
  const getStyle = () => {
    switch (level) {
      case "introductory": return "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300 border-green-200 dark:border-green-800";
      case "intermediate": return "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300 border-blue-200 dark:border-blue-800";
      case "advanced": return "bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-300 border-purple-200 dark:border-purple-800";
      case "foundational": return "bg-[var(--color-section-library)]/10 text-[var(--color-section-library)] border-[var(--color-section-library)]/20";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <Badge variant="outline" className={`text-[10px] uppercase tracking-wider rounded-sm ${getStyle()}`}>
      {level}
    </Badge>
  );
}
