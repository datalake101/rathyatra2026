import { BookOpen, ShoppingBag, Speaker, Shirt, Music, ExternalLink } from "lucide-react";
import { Link } from "wouter";

export default function Shop() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-12 md:py-20">
      <div className="mb-12 border-b border-border pb-12">
        <div className="flex items-center gap-3 mb-4">
          <div className="h-[2px] w-8 bg-[var(--color-section-shop)] dark:bg-muted-foreground"></div>
          <span className="text-sm font-medium uppercase tracking-widest text-muted-foreground">Temple Boutique</span>
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl mb-6">Shop</h1>
        <p className="text-lg text-muted-foreground max-w-2xl">
          Devotional items, literature, and essentials to support your spiritual practice at home.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
        <ShopCategory 
          title="Books" 
          desc="Vedic literature and philosophical treatises." 
          icon={<BookOpen />} 
        />
        <ShopCategory 
          title="Deity Paraphernalia" 
          desc="Items for home worship and altar decoration." 
          icon={<Speaker />} 
        />
        <ShopCategory 
          title="Japa & Meditation" 
          desc="Beads, bags, and meditation aids." 
          icon={<ShoppingBag />} 
        />
        <ShopCategory 
          title="Prasadam & Incense" 
          desc="Pure incense and sanctified items." 
          icon={<ShoppingBag />} 
        />
        <ShopCategory 
          title="Apparel" 
          desc="Dhotis, saris, and devotional clothing." 
          icon={<Shirt />} 
        />
        <ShopCategory 
          title="Music & Audio" 
          desc="Kirtan recordings and lectures." 
          icon={<Music />} 
        />
      </div>

      <div className="bg-card border border-border p-8 md:p-12 text-center max-w-3xl mx-auto">
        <ShoppingBag className="w-12 h-12 mx-auto mb-6 text-muted-foreground" />
        <h2 className="font-serif text-2xl mb-4">Visit the Full Store</h2>
        <p className="text-muted-foreground mb-8">
          The ISKCON Ottawa boutique is located inside the temple. For a wider selection of online items, please visit the official international store.
        </p>
        <a 
          href="#" 
          className="inline-flex items-center justify-center bg-foreground text-background px-6 py-3 text-sm font-medium hover:bg-foreground/90 transition-colors"
          onClick={(e) => e.preventDefault()}
        >
          Visit the ISKCON Store <ExternalLink className="w-4 h-4 ml-2" />
        </a>
      </div>
    </div>
  );
}

function ShopCategory({ title, desc, icon }: { title: string, desc: string, icon: React.ReactNode }) {
  return (
    <div className="group bg-background border border-border p-8 hover:border-[var(--color-section-shop)] hover:shadow-sm transition-all flex flex-col items-center text-center cursor-pointer">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-6 text-foreground group-hover:bg-[var(--color-section-shop)] group-hover:text-white transition-colors">
        <div className="w-6 h-6">{icon}</div>
      </div>
      <h3 className="font-serif text-xl mb-3">{title}</h3>
      <p className="text-sm text-muted-foreground">{desc}</p>
    </div>
  );
}
