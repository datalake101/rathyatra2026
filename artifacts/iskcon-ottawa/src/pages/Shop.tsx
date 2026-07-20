import { useState, useMemo } from "react";
import { Search, BookOpen, Gem, Flame, Shirt, Music, ExternalLink, Beaker } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const categories = [
  { id: "all",      label: "All Items" },
  { id: "books",    label: "Books" },
  { id: "deity",    label: "Deity Paraphernalia" },
  { id: "japa",     label: "Japa & Meditation" },
  { id: "incense",  label: "Prasadam & Incense" },
  { id: "apparel",  label: "Apparel" },
  { id: "music",    label: "Music & Audio" },
];

const products = [
  // Books
  { id: 1,  cat: "books",   name: "Bhagavad-gita As It Is",          sub: "A.C. Bhaktivedanta Swami Prabhupada", price: "24.00", tag: "Foundational", img: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600&q=80" },
  { id: 2,  cat: "books",   name: "Srimad-Bhagavatam",               sub: "Complete 18-volume set",              price: "189.00",tag: "Complete Set", img: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=600&q=80" },
  { id: 3,  cat: "books",   name: "Nectar of Devotion",              sub: "The complete science of bhakti-yoga", price: "18.00", tag: "Essential",    img: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=600&q=80" },
  { id: 4,  cat: "books",   name: "Krishna Book",                    sub: "A.C. Bhaktivedanta Swami Prabhupada", price: "22.00", tag: "Devotional",   img: "https://images.unsplash.com/photo-1532012197267-da84d127e765?w=600&q=80" },
  { id: 5,  cat: "books",   name: "Science of Self-Realization",     sub: "Conversations and essays",            price: "16.00", tag: "Introduction", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80" },

  // Deity Paraphernalia
  { id: 6,  cat: "deity",   name: "Brass Puja Bell",                 sub: "Handcrafted, temple quality",         price: "45.00", tag: "Handcrafted",  img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { id: 7,  cat: "deity",   name: "Deity Offering Plate",            sub: "Polished brass, lotus engraved",      price: "65.00", tag: "Premium",      img: "https://images.unsplash.com/photo-1582582494705-f8ce0b0c24f0?w=600&q=80" },
  { id: 8,  cat: "deity",   name: "Conch Shell (Shankha)",           sub: "Natural, hand-polished",              price: "55.00", tag: "Sacred",       img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" },

  // Japa
  { id: 9,  cat: "japa",    name: "Tulasi Japa Mala",                sub: "108 beads, natural Tulasi wood",      price: "32.00", tag: "Sacred",       img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&q=80" },
  { id: 10, cat: "japa",    name: "Embroidered Japa Bag",            sub: "Hand-stitched cotton, hand bag",      price: "15.00", tag: "Handmade",     img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80" },
  { id: 11, cat: "japa",    name: "Crystal Mala Counter",            sub: "Semi-precious, 27 beads",             price: "28.00", tag: "Accessory",    img: "https://images.unsplash.com/photo-1519985176271-adb1088fa94c?w=600&q=80" },

  // Incense
  { id: 12, cat: "incense", name: "Govinda Pure Sandalwood",         sub: "100 sticks, hand-rolled",             price: "12.00", tag: "Pure",         img: "https://images.unsplash.com/photo-1493612276216-ee3925520721?w=600&q=80" },
  { id: 13, cat: "incense", name: "Temple Incense Collection",       sub: "6 varieties, 60 sticks total",        price: "28.00", tag: "Collection",   img: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&q=80" },
  { id: 14, cat: "incense", name: "Tulasi & Rose Agarbathi",         sub: "Natural, no synthetic fragrance",     price: "10.00", tag: "Natural",      img: "https://images.unsplash.com/photo-1559181567-c3190b7f7c4e?w=600&q=80" },

  // Apparel
  { id: 15, cat: "apparel", name: "White Dhoti",                     sub: "Premium cotton, 4m, temple quality",  price: "38.00", tag: "Cotton",       img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80" },
  { id: 16, cat: "apparel", name: "Kurta & Pajama Set",              sub: "Traditional devotional wear",         price: "55.00", tag: "Traditional",  img: "https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=600&q=80" },

  // Music
  { id: 17, cat: "music",   name: "Morning Kirtan",                  sub: "HH Jayadvaita Swami — CD",            price: "16.00", tag: "Kirtan",       img: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&q=80" },
  { id: 18, cat: "music",   name: "Prabhupada Lectures Vol. 1",      sub: "Original recordings — USB drive",     price: "40.00", tag: "Archive",      img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=600&q=80" },
];

export default function Shop() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() =>
    products.filter(p => {
      const matchesCat = activeCategory === "all" || p.cat === activeCategory;
      const q = search.toLowerCase();
      const matchesSearch = !q || p.name.toLowerCase().includes(q) || p.sub.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    }), [activeCategory, search]);

  const count = filtered.length;

  return (
    <div className="min-h-screen w-full bg-background">

      {/* ── Page Header ── */}
      <div className="max-w-[1400px] mx-auto px-8 pt-20 pb-12">
        <div className="flex items-center gap-4 mb-5">
          <div className="h-px w-10 bg-primary" />
          <span className="font-sans font-extralight text-[10px] tracking-[0.35em] uppercase text-primary">
            Temple Boutique
          </span>
        </div>
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h1 className="font-display font-light text-7xl md:text-8xl tracking-tight leading-none">
            Shop
          </h1>
          <p className="font-sans font-extralight text-[13px] text-muted-foreground max-w-xs leading-relaxed md:text-right">
            Devotional items, sacred literature, and essentials for your spiritual practice.
          </p>
        </div>
      </div>

      {/* ── Divider ── */}
      <div className="max-w-[1400px] mx-auto px-8">
        <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      </div>

      {/* ── Search ── */}
      <div className="max-w-[1400px] mx-auto px-8 py-10">
        <div
          className="relative bg-card transition-all duration-[600ms]"
          style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.45), 0 8px 32px rgba(0,0,0,0.35)" }}
        >
          <Search
            className="absolute left-6 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none"
            strokeWidth={1.5}
          />
          <input
            type="text"
            placeholder="Search items, materials, traditions…"
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-transparent pl-14 pr-6 py-5 font-sans font-light text-[14px] text-foreground placeholder:text-muted-foreground/40 focus:outline-none"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-lg leading-none"
            >
              ×
            </button>
          )}
        </div>
      </div>

      {/* ── Body: Sidebar + Grid ── */}
      <div className="max-w-[1400px] mx-auto px-8 pb-32 flex gap-14 items-start">

        {/* Sidebar */}
        <aside className="w-52 shrink-0 sticky top-24">
          <p className="font-sans font-extralight text-[10px] tracking-[0.35em] uppercase text-primary mb-6">
            Categories
          </p>
          <nav className="flex flex-col">
            {categories.map(cat => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`
                    text-left py-3 flex items-center justify-between group
                    transition-all duration-[600ms] border-l-2 pl-4
                    ${active
                      ? "border-primary text-foreground"
                      : "border-transparent text-foreground/40 hover:text-foreground/80 hover:border-foreground/20"
                    }
                  `}
                >
                  <span className="font-display text-xl font-light tracking-tight">
                    {cat.label}
                  </span>
                  {active && (
                    <motion.div
                      layoutId="cat-pip"
                      className="w-1 h-1 rounded-full bg-primary mr-1"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Store info */}
          <div className="mt-14 pt-10">
            <div className="h-px bg-gradient-to-r from-primary/20 to-transparent mb-8" />
            <p className="font-sans font-extralight text-[10px] tracking-[0.35em] uppercase text-primary mb-4">
              In-Person
            </p>
            <p className="font-sans font-extralight text-[12px] text-muted-foreground leading-relaxed mb-5">
              Visit our temple boutique at 212 Somerset St E, Ottawa.
            </p>
            <a
              href="https://store.krishna.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-sans font-extralight text-[11px] tracking-[0.2em] uppercase text-muted-foreground hover:text-primary transition-colors duration-[600ms]"
            >
              Online Store <ExternalLink className="w-3 h-3" strokeWidth={1.5} />
            </a>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="flex-1 min-w-0">
          {/* Count */}
          <div className="flex items-center justify-between mb-8">
            <span className="font-sans font-extralight text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
              {count} {count === 1 ? "item" : "items"}
              {activeCategory !== "all" && (
                <> in <span className="text-foreground/70">{categories.find(c => c.id === activeCategory)?.label}</span></>
              )}
            </span>
          </div>

          <AnimatePresence mode="wait">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center justify-center py-32"
              >
                <p className="font-display italic text-4xl text-muted-foreground/50 mb-3">Nothing found.</p>
                <button
                  onClick={() => { setSearch(""); setActiveCategory("all"); }}
                  className="font-sans font-extralight text-[11px] tracking-widest uppercase text-primary hover:text-primary/70 transition-colors duration-[600ms]"
                >
                  Clear filters →
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={activeCategory + search}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                className="grid grid-cols-2 xl:grid-cols-3 gap-5"
              >
                {filtered.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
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
