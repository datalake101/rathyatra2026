import { useParams, Link } from "wouter";
import { useBooks } from "@/hooks/use-data";
import { ArrowLeft, BookOpen } from "lucide-react";

export default function LibraryBook() {
  const { slug } = useParams<{ slug: string }>();
  const { data: books, isLoading } = useBooks();
  
  const book = books?.find(b => b.slug === slug);
  
  if (isLoading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-[1px] bg-primary animate-pulse" />
      </div>
    );
  }
  
  if (!book) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground font-sans font-light text-lg">Book not found.</p>
          <Link href="/library" className="text-primary text-sm tracking-widest uppercase mt-4 inline-block">← Back to Library</Link>
        </div>
      </div>
    );
  }
  
  // Extended descriptions per book - keyed by slug
  const EXTENDED: Record<string, string[]> = {
    "bhagavad-gita-as-it-is": [
      "The Bhagavad-gita is one of the most important texts of world literature — a conversation between the Supreme Person, Sri Krishna, and His devoted friend Arjuna, spoken on the battlefield of Kurukshetra just before the great war of the Mahabharata. In eighteen chapters covering some seven hundred verses, it addresses the most fundamental questions of existence: Who am I? What is the purpose of life? How should I act in the world? What happens after death?",
      "What distinguishes Srila Prabhupada's translation from the hundreds of editions that preceded it is his refusal to render the text allegorically or impersonally. He presents Krishna as a real person, Arjuna as a real devotee in distress, and the conversation as genuine philosophical instruction — not a metaphor for the conflict between higher and lower natures. His purports, which often exceed the length of the translated verses themselves, draw on the full tradition of Vaishnava commentary to illuminate each verse in its authentic context.",
      "The book has been translated into more than eighty languages and has sold over five hundred million copies since its publication in 1972, making it one of the most widely distributed books in the world. It is used as a primary text in ISKCON temples and study programmes worldwide and is regularly cited by scholars, philosophers, and spiritual practitioners of every tradition as one of the essential works of world religious literature.",
    ],
    "srimad-bhagavatam": [
      "The Srimad-Bhagavatam — also known as the Bhagavata Purana — is considered the ripened fruit of the Vedic tree of knowledge. Composed by the sage Vyasadeva and traditionally dated to five thousand years ago, it comprises twelve cantos spanning some eighteen thousand Sanskrit verses covering cosmology, philosophy, devotional practice, and the biographies of great sages, kings, and incarnations of the Lord.",
      "Srila Prabhupada began his translation of the Bhagavatam in India in 1962, publishing the first three volumes before leaving for America. He continued the work until his last days, dictating purports in his final months despite his advanced age and failing health. The complete translation, totalling thirty volumes with extensive commentary, was finished posthumously by his senior disciples under the auspices of the Bhaktivedanta Book Trust.",
      "The Bhagavatam's tenth canto, describing the life and pastimes of Lord Krishna, is particularly beloved. Its detailed accounts of Krishna's childhood, youth, and activities in Vrindavana and Mathura form the basis of much of ISKCON's devotional culture and art. Prabhupada's purports throughout the work reveal a scholar of extraordinary depth, synthesising grammar, history, philosophy, and personal realisation in a way that makes the ancient text immediate and alive.",
    ]
  };
  
  const extended = EXTENDED[book.slug] ?? [
    book.description,
    "This work by Srila A.C. Bhaktivedanta Swami Prabhupada represents one of the most important contributions to Vaishnava literature in the modern era. Drawing on a lifetime of study, practice, and realisation, Prabhupada presents the teachings of the Vedic tradition in a form that is accessible to readers from every background — whether they come as scholars, practitioners, or curious seekers.",
    "The Bhaktivedanta Book Trust continues to distribute this work worldwide in over fifty languages. It is available in print through ISKCON centres and temples, and in digital format through the Vedabase. For those beginning a serious study of bhakti philosophy, this volume offers an entry point that is both intellectually rigorous and devotionally rich."
  ];
  
  const levelLabel: Record<string, string> = {
    introductory: "Introductory",
    foundational: "Foundational",
    intermediate: "Intermediate",
    advanced: "Advanced",
  };
  
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-20 pb-32">
        {/* Back link */}
        <Link href="/library" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-500 font-sans font-light text-[13px] tracking-widest uppercase mb-16">
          <ArrowLeft className="w-4 h-4" /> Library
        </Link>
        
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-[1px] bg-primary" />
          <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">{book.category}</span>
        </div>
        
        {/* Title */}
        <h1 className="font-display text-5xl md:text-7xl font-light text-foreground mb-4 leading-[1] max-w-4xl">{book.title}</h1>
        
        {/* Author */}
        <p className="font-sans font-light text-base text-primary mb-12 tracking-wide">{book.author}</p>
        
        {/* Meta strip */}
        <div className="flex flex-wrap gap-12 mb-16">
          {book.pages && (
            <div>
              <div className="font-sans font-light text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-1">Pages</div>
              <div className="font-display text-3xl font-light text-foreground">{book.pages.toLocaleString()}</div>
            </div>
          )}
          {book.readingLevel && (
            <div>
              <div className="font-sans font-light text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-1">Level</div>
              <div className="font-display text-3xl font-light text-foreground">{levelLabel[book.readingLevel] ?? book.readingLevel}</div>
            </div>
          )}
          {book.format && (
            <div>
              <div className="font-sans font-light text-[11px] tracking-[0.25em] uppercase text-muted-foreground mb-1">Available as</div>
              <div className="font-display text-3xl font-light text-foreground capitalize">{book.format.join(', ')}</div>
            </div>
          )}
        </div>
        
        {/* Gold rule */}
        <div className="w-16 h-[1px] bg-primary mb-16" />
        
        {/* Body */}
        <div className="max-w-3xl space-y-8">
          {extended.map((para: string, i: number) => (
            <p key={i} className="font-sans font-light text-base leading-[1.9] text-foreground/80">{para}</p>
          ))}
        </div>
        
        {/* CTA */}
        <div className="mt-20">
          <Link href="/shop/books" className="inline-flex items-center gap-3 font-sans font-light text-[13px] tracking-widest uppercase text-primary hover:text-primary/70 transition-colors duration-500">
            <BookOpen className="w-4 h-4" /> Order a copy from the Temple Boutique
          </Link>
        </div>
      </div>
    </div>
  );
}
