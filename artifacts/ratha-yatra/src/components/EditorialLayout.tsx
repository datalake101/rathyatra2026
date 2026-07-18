import React from 'react';
import { GalleryItem } from '../hooks/useGallery';
import { ImageBlock } from './ImageBlock';
import { VerseCard, GITA_VERSES } from './VerseCard';

interface EditorialLayoutProps {
  items: GalleryItem[];
}

// Layout patterns
// Pattern A: One full-width landscape image
const PatternA = ({ items }: { items: GalleryItem[] }) => {
  if (!items[0]) return null;
  return (
    <div className="w-full py-12 md:py-24">
      <ImageBlock item={items[0]} className="w-full h-[50vh] md:h-[70vh]" />
    </div>
  );
};

// Pattern B: Two-image split
const PatternB = ({ items }: { items: GalleryItem[] }) => {
  if (items.length < 2) return null;
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-24 flex flex-col md:flex-row gap-4 md:gap-8 items-start">
      <ImageBlock item={items[0]} className="w-full md:w-[60%] h-[40vh] md:h-[60vh]" />
      <ImageBlock item={items[1]} className="w-full md:w-[40%] h-[50vh] md:h-[70vh] mt-8 md:mt-24" />
    </div>
  );
};

// Pattern D: Three-image editorial collage
const PatternD = ({ items }: { items: GalleryItem[] }) => {
  if (items.length < 3) return null;
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-24 flex flex-col md:flex-row gap-4 md:gap-8">
      <ImageBlock item={items[0]} className="w-full md:w-1/2 h-[60vh] md:h-[80vh]" />
      <div className="w-full md:w-1/2 flex flex-col gap-4 md:gap-8">
        <ImageBlock item={items[1]} className="w-full h-[30vh] md:h-[40vh]" />
        <ImageBlock item={items[2]} className="w-full h-[30vh] md:h-[40vh] ml-0 md:ml-12" />
      </div>
    </div>
  );
};

// Pattern E: Asymmetric with pull-quote text space
const PatternE = ({ items }: { items: GalleryItem[] }) => {
  if (!items[0]) return null;
  return (
    <div className="container mx-auto px-4 md:px-16 py-12 md:py-32 flex flex-col md:flex-row items-center gap-12">
      <div className="w-full md:w-[45%] order-2 md:order-1 px-4 md:px-12 text-center md:text-left">
        <h3 className="font-display italic text-3xl md:text-5xl text-foreground mb-6">
          The Path of Devotion
        </h3>
        <p className="font-serif text-lg text-secondary leading-relaxed">
          Through the bustling streets of the capital, the ancient chariot moves, carrying with it a timeless message of universal love and spiritual equality.
        </p>
      </div>
      <ImageBlock item={items[0]} className="w-full md:w-[55%] h-[60vh] md:h-[80vh] order-1 md:order-2" />
    </div>
  );
};

// Pattern F: One full-width portrait hero
const PatternF = ({ items }: { items: GalleryItem[] }) => {
  if (!items[0]) return null;
  return (
    <div className="w-full py-12 md:py-24 flex justify-center bg-muted/30">
      <ImageBlock item={items[0]} className="w-[90%] md:max-w-[600px] h-[70vh] md:h-[90vh]" />
    </div>
  );
};

// Pattern H: Two landscape side by side
const PatternH = ({ items }: { items: GalleryItem[] }) => {
  if (items.length < 2) return null;
  return (
    <div className="w-full px-4 md:px-8 py-12 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-4">
      <ImageBlock item={items[0]} className="w-full h-[40vh] md:h-[50vh]" />
      <ImageBlock item={items[1]} className="w-full h-[40vh] md:h-[50vh]" />
    </div>
  );
};

// Pattern I: Cinematic panorama
const PatternI = ({ items }: { items: GalleryItem[] }) => {
  if (!items[0]) return null;
  return (
    <div className="w-full py-16 md:py-32">
      <ImageBlock item={items[0]} className="w-full h-[50vh] md:h-[80vh]" />
    </div>
  );
};

// Pattern J: Masonry burst
const PatternJ = ({ items }: { items: GalleryItem[] }) => {
  if (items.length < 4) return null;
  return (
    <div className="container mx-auto px-4 md:px-8 py-12 md:py-24 grid grid-cols-2 gap-2 md:gap-4">
      <ImageBlock item={items[0]} className="w-full h-[30vh] md:h-[50vh]" />
      <ImageBlock item={items[1]} className="w-full h-[40vh] md:h-[60vh] -mt-8 md:-mt-16" />
      <ImageBlock item={items[2]} className="w-full h-[40vh] md:h-[60vh] -mt-12 md:-mt-24" />
      <ImageBlock item={items[3]} className="w-full h-[30vh] md:h-[50vh]" />
    </div>
  );
};

export function EditorialLayout({ items }: EditorialLayoutProps) {
  const layouts = [];
  let i = 1; // start from 1 because 0 is hero
  let verseIndex = 0;
  
  // Cycle: A -> B -> C(Verse) -> D -> E -> F -> G(Verse) -> H -> I -> J -> repeat
  
  while (i < items.length) {
    // Pattern A (needs 1)
    if (i < items.length) {
      layouts.push(<PatternA key={`A-${i}`} items={[items[i]]} />);
      i += 1;
    }
    
    // Pattern B (needs 2)
    if (i + 1 < items.length) {
      layouts.push(<PatternB key={`B-${i}`} items={[items[i], items[i+1]]} />);
      i += 2;
    }
    
    // Pattern C (Verse)
    layouts.push(<VerseCard key={`C-${i}`} verse={GITA_VERSES[verseIndex % GITA_VERSES.length]} />);
    verseIndex++;
    
    // Pattern D (needs 3)
    if (i + 2 < items.length) {
      layouts.push(<PatternD key={`D-${i}`} items={[items[i], items[i+1], items[i+2]]} />);
      i += 3;
    }
    
    // Pattern E (needs 1)
    if (i < items.length) {
      layouts.push(<PatternE key={`E-${i}`} items={[items[i]]} />);
      i += 1;
    }
    
    // Pattern F (needs 1)
    if (i < items.length) {
      layouts.push(<PatternF key={`F-${i}`} items={[items[i]]} />);
      i += 1;
    }
    
    // Pattern G (Verse)
    layouts.push(<VerseCard key={`G-${i}`} verse={GITA_VERSES[verseIndex % GITA_VERSES.length]} />);
    verseIndex++;
    
    // Pattern H (needs 2)
    if (i + 1 < items.length) {
      layouts.push(<PatternH key={`H-${i}`} items={[items[i], items[i+1]]} />);
      i += 2;
    }
    
    // Pattern I (needs 1)
    if (i < items.length) {
      layouts.push(<PatternI key={`I-${i}`} items={[items[i]]} />);
      i += 1;
    }
    
    // Pattern J (needs 4)
    if (i + 3 < items.length) {
      layouts.push(<PatternJ key={`J-${i}`} items={[items[i], items[i+1], items[i+2], items[i+3]]} />);
      i += 4;
    }
  }

  return (
    <section id="journey" className="w-full bg-background pt-10">
      {layouts}
    </section>
  );
}
