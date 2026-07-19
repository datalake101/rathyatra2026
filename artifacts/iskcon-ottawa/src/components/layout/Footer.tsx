import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        
        <div className="flex flex-col items-center justify-center mb-20">
          <img
            src={`${import.meta.env.BASE_URL}iskcon-lotus.svg`}
            alt="ISKCON Lotus"
            className="h-14 w-auto mb-6 transition-all duration-[600ms] hover:scale-[1.02]"
            style={{ filter: 'brightness(0) saturate(100%) invert(68%) sepia(40%) saturate(600%) hue-rotate(5deg) brightness(95%)' }}
          />
          <Link href="/" className="font-display text-2xl tracking-[0.2em] font-light uppercase text-foreground hover:text-primary transition-colors duration-[600ms]">
            ISKCON Ottawa
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border-t border-border pt-16">
          <div className="md:col-span-1">
            <p className="font-sans font-light text-[13px] text-muted-foreground mb-8 leading-relaxed max-w-sm">
              The International Society for Krishna Consciousness.<br/>
              A serious, welcoming place for spiritual discovery.
            </p>
            <div className="font-sans font-light text-[13px] text-foreground/80 space-y-1">
              <p>212 Somerset St E</p>
              <p>Ottawa, ON K1N 6V4</p>
              <p>Canada</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-foreground mb-6">Discover</h4>
            <ul className="space-y-4 font-sans font-light text-[13px]">
              <li><Link href="/prabhupada" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Srila Prabhupada</Link></li>
              <li><Link href="/library" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Library</Link></li>
              <li><Link href="/festivals" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Festivals</Link></li>
              <li><Link href="/gallery" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Gallery</Link></li>
              <li><Link href="/shop" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Shop</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-foreground mb-6">Resources</h4>
            <ul className="space-y-4 font-sans font-light text-[13px]">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Sunday Feast</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Daily Schedule</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Book Distribution</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-foreground mb-6">Connect</h4>
            <ul className="space-y-4 font-sans font-light text-[13px]">
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Newsletter</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Facebook</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">Instagram</a></li>
              <li><a href="#" className="text-muted-foreground hover:text-foreground transition-colors duration-[600ms]">YouTube</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-20 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="font-sans font-light text-[11px] tracking-widest text-muted-foreground uppercase">
            © {new Date().getFullYear()} ISKCON Ottawa. All rights reserved.
          </p>
          <div className="flex gap-6 font-sans font-light text-[11px] tracking-widest text-muted-foreground uppercase">
            <a href="#" className="hover:text-foreground transition-colors duration-[600ms]">Privacy</a>
            <a href="#" className="hover:text-foreground transition-colors duration-[600ms]">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
}