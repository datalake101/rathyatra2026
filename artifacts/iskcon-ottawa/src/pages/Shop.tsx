import { BookOpen, ShoppingBag, Speaker, Shirt, Music, ExternalLink } from "lucide-react";

export default function Shop() {
  return (
    <div className="w-full max-w-7xl mx-auto px-6 py-20 md:py-32">
      <div className="mb-20 pb-16 border-b border-border">
        <div className="flex items-center gap-4 mb-6">
          <div className="h-[1px] w-12 bg-primary"></div>
          <span className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary">Temple Boutique</span>
        </div>
        <h1 className="font-display font-light text-5xl md:text-7xl lg:text-8xl mb-8 tracking-tight">Shop</h1>
        <p className="font-sans font-light text-lg text-muted-foreground max-w-3xl leading-relaxed">
          Devotional items, literature, and essentials to support your spiritual practice at home.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-24">
        <ShopCategory 
          title="Books" 
          desc="Vedic literature and philosophical treatises." 
          icon={<BookOpen strokeWidth={1} />} 
        />
        <ShopCategory 
          title="Deity Paraphernalia" 
          desc="Items for home worship and altar decoration." 
          icon={<Speaker strokeWidth={1} />} 
        />
        <ShopCategory 
          title="Japa & Meditation" 
          desc="Beads, bags, and meditation aids." 
          icon={<ShoppingBag strokeWidth={1} />} 
        />
        <ShopCategory 
          title="Prasadam & Incense" 
          desc="Pure incense and sanctified items." 
          icon={<ShoppingBag strokeWidth={1} />} 
        />
        <ShopCategory 
          title="Apparel" 
          desc="Dhotis, saris, and devotional clothing." 
          icon={<Shirt strokeWidth={1} />} 
        />
        <ShopCategory 
          title="Music & Audio" 
          desc="Kirtan recordings and lectures." 
          icon={<Music strokeWidth={1} />} 
        />
      </div>

      <div className="border border-border p-16 md:p-24 text-center max-w-4xl mx-auto bg-card hover:border-primary/30 transition-colors duration-[600ms]">
        <ShoppingBag className="w-12 h-12 mx-auto mb-10 text-primary" strokeWidth={1} />
        <h2 className="font-display italic text-4xl mb-6 font-light">Visit the Full Store</h2>
        <p className="font-sans font-light text-[15px] leading-relaxed text-muted-foreground mb-12 max-w-xl mx-auto">
          The ISKCON Ottawa boutique is located inside the temple. For a wider selection of online items, please visit the official international store.
        </p>
        <button 
          className="group inline-flex items-center justify-center border border-foreground/20 text-foreground px-8 py-4 hover:border-primary hover:text-primary transition-all duration-[600ms]"
          onClick={(e) => e.preventDefault()}
        >
          <span className="font-sans font-light text-[11px] tracking-[0.2em] uppercase">Visit ISKCON Store</span>
          <ExternalLink className="w-4 h-4 ml-4 transition-transform duration-[600ms] group-hover:translate-x-1 group-hover:-translate-y-1" strokeWidth={1.5} />
        </button>
      </div>
    </div>
  );
}

function ShopCategory({ title, desc, icon }: { title: string, desc: string, icon: React.ReactNode }) {
  return (
    <div className="group border border-border p-12 hover:border-primary/50 transition-colors duration-[600ms] flex flex-col items-center text-center cursor-pointer bg-card hover:bg-background">
      <div className="w-20 h-20 border border-border rounded-full flex items-center justify-center mb-8 text-foreground/50 group-hover:border-primary group-hover:text-primary transition-colors duration-[600ms]">
        <div className="w-8 h-8">{icon}</div>
      </div>
      <h3 className="font-display italic text-3xl mb-4 font-light group-hover:text-primary transition-colors duration-[600ms]">{title}</h3>
      <p className="font-sans font-light text-[13px] leading-relaxed text-muted-foreground">{desc}</p>
    </div>
  );
}