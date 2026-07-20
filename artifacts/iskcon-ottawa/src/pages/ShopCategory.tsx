import { useParams, Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES: Record<string, string> = {
  "books": "Books",
  "deity-paraphernalia": "Deity Paraphernalia",
  "japa-meditation": "Japa & Meditation",
  "prasadam-incense": "Prasadam & Incense",
  "apparel": "Apparel",
  "music-audio": "Music & Audio"
};

// Extracted from Shop.tsx
const products = [
  // Books
  { id: 1,  cat: "books",   name: "Bhagavad-gita As It Is",          sub: "A.C. Bhaktivedanta Swami Prabhupada", price: "24.00", tag: "Foundational", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80" },
  { id: 2,  cat: "books",   name: "Srimad-Bhagavatam",               sub: "Complete 18-volume set",              price: "189.00",tag: "Complete Set", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80" },
  { id: 3,  cat: "books",   name: "Nectar of Devotion",              sub: "The complete science of bhakti-yoga", price: "18.00", tag: "Essential",    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80" },
  { id: 4,  cat: "books",   name: "Krishna Book",                    sub: "A.C. Bhaktivedanta Swami Prabhupada", price: "22.00", tag: "Devotional",   img: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80" },
  { id: 5,  cat: "books",   name: "Science of Self-Realization",     sub: "Conversations and essays",            price: "16.00", tag: "Introduction", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" },

  // Deity Paraphernalia
  { id: 6,  cat: "deity-paraphernalia", name: "Brass Puja Bell",                 sub: "Handcrafted, temple quality",         price: "45.00", tag: "Handcrafted",  img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { id: 7,  cat: "deity-paraphernalia", name: "Deity Offering Plate",            sub: "Polished brass, lotus engraved",      price: "65.00", tag: "Premium",      img: "https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?w=600&q=80" },
  { id: 8,  cat: "deity-paraphernalia", name: "Conch Shell (Shankha)",           sub: "Natural, hand-polished",              price: "55.00", tag: "Sacred",       img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" },

  // Japa
  { id: 9,  cat: "japa-meditation",    name: "Tulasi Japa Mala",                sub: "108 beads, natural Tulasi wood",      price: "32.00", tag: "Sacred",       img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" },
  { id: 10, cat: "japa-meditation",    name: "Embroidered Japa Bag",            sub: "Hand-stitched cotton, hand bag",      price: "15.00", tag: "Handmade",     img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80" },
  { id: 11, cat: "japa-meditation",    name: "Crystal Mala Counter",            sub: "Semi-precious, 27 beads",             price: "28.00", tag: "Accessory",    img: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=600&q=80" },

  // Incense
  { id: 12, cat: "prasadam-incense", name: "Govinda Pure Sandalwood",         sub: "100 sticks, hand-rolled",             price: "12.00", tag: "Pure",         img: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=600&q=80" },
  { id: 13, cat: "prasadam-incense", name: "Temple Incense Collection",       sub: "6 varieties, 60 sticks total",        price: "28.00", tag: "Collection",   img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80" },
  { id: 14, cat: "prasadam-incense", name: "Tulasi & Rose Agarbathi",         sub: "Natural, no synthetic fragrance",     price: "10.00", tag: "Natural",      img: "https://images.unsplash.com/photo-1559181567-c3190b7f7c4e?w=600&q=80" },

  // Apparel
  { id: 15, cat: "apparel", name: "White Dhoti",                     sub: "Premium cotton, 4m, temple quality",  price: "38.00", tag: "Cotton",       img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { id: 16, cat: "apparel", name: "Kurta & Pajama Set",              sub: "Traditional devotional wear",         price: "55.00", tag: "Traditional",  img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80" },

  // Music
  { id: 17, cat: "music-audio",   name: "Morning Kirtan",                  sub: "HH Jayadvaita Swami — CD",            price: "16.00", tag: "Kirtan",       img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80" },
  { id: 18, cat: "music-audio",   name: "Prabhupada Lectures Vol. 1",      sub: "Original recordings — USB drive",     price: "40.00", tag: "Archive",      img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80" },
];

export default function ShopCategory() {
  const { category } = useParams<{ category: string }>();
  const categoryName = CATEGORIES[category ?? ""];
  const filteredProducts = products.filter(p => p.cat === category);

  if (!categoryName) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground font-sans font-light text-lg">Category not found.</p>
          <Link href="/shop" className="text-primary text-sm tracking-widest uppercase mt-4 inline-block">← Back to Shop</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-6 md:px-16 pt-20 pb-32">
        {/* Back link */}
        <Link href="/shop" className="inline-flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors duration-500 font-sans font-light text-[13px] tracking-widest uppercase mb-16">
          <ArrowLeft className="w-4 h-4" /> Shop
        </Link>
        
        {/* Eyebrow */}
        <div className="flex items-center gap-4 mb-8">
          <div className="w-10 h-[1px] bg-primary" />
          <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">Temple Boutique</span>
        </div>
        
        {/* Title */}
        <h1 className="font-display text-6xl md:text-8xl font-light text-foreground mb-16 leading-[0.95]">{categoryName}</h1>
        
        {filteredProducts.length === 0 ? (
          <p className="text-muted-foreground font-sans font-light">No items in this category yet.</p>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
          >
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}

function ProductCard({ product, index }: { product: typeof products[number]; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: index * 0.04 }}
      className="group bg-card cursor-pointer relative overflow-hidden"
      style={{
        boxShadow: "0 2px 8px rgba(0,0,0,0.50), 0 8px 28px rgba(0,0,0,0.35), 0 20px 52px rgba(0,0,0,0.22)",
        transition: "box-shadow 700ms cubic-bezier(0.25,0.1,0.25,1), transform 700ms cubic-bezier(0.25,0.1,0.25,1)",
      }}
      onMouseEnter={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = "0 4px 16px rgba(0,0,0,0.65), 0 16px 48px rgba(0,0,0,0.50), 0 32px 80px rgba(0,0,0,0.38)";
        el.style.transform = "translateY(-6px)";
      }}
      onMouseLeave={e => {
        const el = e.currentTarget as HTMLElement;
        el.style.boxShadow = "0 2px 8px rgba(0,0,0,0.50), 0 8px 28px rgba(0,0,0,0.35), 0 20px 52px rgba(0,0,0,0.22)";
        el.style.transform = "translateY(0)";
      }}
    >
      {/* Image */}
      <div className="aspect-[3/4] overflow-hidden bg-muted relative">
        <img
          src={product.img}
          alt={product.name}
          className="w-full h-full object-cover transition-transform duration-[700ms] ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:scale-[1.06]"
          loading="lazy"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-card/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-[600ms]" />
        {/* Tag */}
        <div className="absolute top-4 left-4">
          <span className="font-sans font-extralight text-[9px] tracking-[0.3em] uppercase text-primary bg-background/80 px-3 py-1"
            style={{ backdropFilter: "blur(8px)" }}>
            {product.tag}
          </span>
        </div>
      </div>

      {/* Info */}
      <div className="p-5">
        <h3 className="font-display italic text-xl font-light text-foreground leading-snug mb-1 group-hover:text-primary transition-colors duration-[600ms]">
          {product.name}
        </h3>
        <p className="font-sans font-extralight text-[11px] text-muted-foreground mb-4 leading-relaxed">
          {product.sub}
        </p>
        <div className="flex items-center justify-between">
          <span className="font-sans font-light text-[15px] text-foreground tabular-nums">
            ${product.price}
          </span>
          <span className="font-sans font-extralight text-[10px] tracking-[0.25em] uppercase text-muted-foreground group-hover:text-primary transition-colors duration-[600ms]">
            View →
          </span>
        </div>
      </div>
    </motion.div>
  );
}
