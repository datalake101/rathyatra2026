import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
          <div className="md:col-span-1">
            <Link href="/" className="font-serif text-xl tracking-wide font-medium block mb-4">
              ISKCON OTTAWA
            </Link>
            <p className="text-sm text-muted-foreground mb-6">
              The International Society for Krishna Consciousness.<br/>
              A serious, welcoming place for spiritual discovery.
            </p>
            <div className="text-sm text-foreground/80 space-y-1">
              <p>212 Somerset St E</p>
              <p>Ottawa, ON K1N 6V4</p>
              <p>Canada</p>
            </div>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-4 text-foreground">Discover</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/prabhupada" className="hover:text-primary transition-colors">Srila Prabhupada</Link></li>
              <li><Link href="/library" className="hover:text-primary transition-colors">Library</Link></li>
              <li><Link href="/festivals" className="hover:text-primary transition-colors">Festivals</Link></li>
              <li><Link href="/gallery" className="hover:text-primary transition-colors">Gallery</Link></li>
              <li><Link href="/shop" className="hover:text-primary transition-colors">Shop</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-4 text-foreground">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Sunday Feast</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Daily Schedule</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Book Distribution</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Contact Us</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-serif text-lg mb-4 text-foreground">Connect</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="#" className="hover:text-primary transition-colors">Newsletter</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Facebook</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">YouTube</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} ISKCON Ottawa. All rights reserved.
          </p>
          <div className="flex gap-4 text-xs text-muted-foreground">
            <a href="#" className="hover:text-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
