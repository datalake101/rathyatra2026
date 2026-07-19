import React, { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { 
  Menu, X, BookOpen, User, Book, Map, Users, Users2, 
  MessageSquare, Video, Mail, CalendarDays, Camera, Film,
  Image as ImageIcon, ShoppingBag, Music, ShieldCheck, Speaker, Shirt, ArrowRight
} from "lucide-react";

type NavSection = "Home" | "Prabhupada" | "Library" | "Festivals" | "Gallery" | "Shop";

export function Navbar() {
  const [location] = useLocation();
  const [openSection, setOpenSection] = useState<NavSection | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setOpenSection(null);
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenSection(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenSection(null);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleMouseEnter = (section: NavSection) => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    if (section !== "Home") {
      setOpenSection(section);
    } else {
      setOpenSection(null);
    }
  };

  const handleMouseLeave = () => {
    timeoutRef.current = window.setTimeout(() => {
      setOpenSection(null);
    }, 150); // slight delay to make it feel natural
  };

  const navLinks: { label: NavSection; path: string }[] = [
    { label: "Home", path: "/" },
    { label: "Prabhupada", path: "/prabhupada" },
    { label: "Library", path: "/library" },
    { label: "Festivals", path: "/festivals" },
    { label: "Gallery", path: "/gallery" },
    { label: "Shop", path: "/shop" },
  ];

  const getSectionPath = (section: NavSection) => navLinks.find((l) => l.label === section)?.path || "/";

  const isActive = (path: string) => {
    if (path === "/") return location === "/";
    return location.startsWith(path);
  };

  return (
    <div 
      ref={navRef} 
      className="sticky top-0 z-50 w-full bg-background border-b border-border shadow-sm"
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-xl tracking-wide font-medium flex items-center gap-2 hover:opacity-80 transition-opacity">
          <img src={import.meta.env.BASE_URL + "favicon.svg"} alt="" className="w-6 h-6 object-contain hidden" onError={(e) => (e.currentTarget.style.display = 'none')} />
          ISKCON OTTAWA
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center h-full gap-8">
          {navLinks.map((link) => (
            <div 
              key={link.label}
              className="h-full flex items-center relative group"
              onMouseEnter={() => handleMouseEnter(link.label)}
            >
              {link.label === "Home" ? (
                <Link 
                  href={link.path}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary h-full flex items-center border-b-2 px-1",
                    isActive(link.path) ? "border-primary text-foreground" : "border-transparent text-foreground/80"
                  )}
                >
                  {link.label}
                </Link>
              ) : (
                <button
                  aria-expanded={openSection === link.label}
                  aria-controls={`mega-menu-${link.label}`}
                  className={cn(
                    "text-sm font-medium transition-colors hover:text-primary h-full flex items-center border-b-2 px-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
                    isActive(link.path) || openSection === link.label ? "border-primary text-foreground" : "border-transparent text-foreground/80"
                  )}
                  onClick={() => setOpenSection(openSection === link.label ? null : link.label)}
                >
                  {link.label}
                </button>
              )}
            </div>
          ))}
        </nav>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-foreground/80 hover:text-foreground"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Desktop Mega Menus */}
      <div className="hidden md:block absolute top-full left-0 w-full z-40 overflow-hidden pointer-events-none">
        <AnimatePresence>
          {openSection && openSection !== "Home" && (
            <motion.div
              id={`mega-menu-${openSection}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.24, ease: "easeOut" }}
              className="w-full bg-background border-b border-border shadow-md pointer-events-auto relative"
            >
              <MegaMenuContent section={openSection} closeMenu={() => setOpenSection(null)} getSectionPath={getSectionPath} />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-border bg-background overflow-hidden"
          >
            <div className="px-6 py-4 flex flex-col space-y-4">
              {navLinks.map((link) => (
                <div key={link.label} className="border-b border-border/50 pb-2 last:border-0 last:pb-0">
                  {link.label === "Home" ? (
                    <Link href={link.path} className="text-lg font-serif block py-2" onClick={() => setIsMobileMenuOpen(false)}>
                      {link.label}
                    </Link>
                  ) : (
                    <MobileAccordionItem 
                      label={link.label} 
                      isOpen={openSection === link.label}
                      onToggle={() => setOpenSection(openSection === link.label ? null : link.label)}
                      getSectionPath={getSectionPath}
                      closeMenu={() => setIsMobileMenuOpen(false)}
                    />
                  )}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileAccordionItem({ 
  label, 
  isOpen, 
  onToggle, 
  getSectionPath,
  closeMenu
}: { 
  label: NavSection; 
  isOpen: boolean; 
  onToggle: () => void;
  getSectionPath: (s: NavSection) => string;
  closeMenu: () => void;
}) {
  return (
    <div>
      <button 
        onClick={onToggle}
        className="w-full text-left flex justify-between items-center py-2"
      >
        <span className="text-lg font-serif">{label}</span>
        <span className="text-xl leading-none">{isOpen ? "−" : "+"}</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="py-2 pl-4">
              <Link href={getSectionPath(label)} className="text-primary font-medium text-sm flex items-center mb-4" onClick={closeMenu}>
                Visit {label} Overview <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
              {/* Minimal mobile representation of mega menu */}
              <div className="text-sm text-muted-foreground italic mb-2">Explore the section via the desktop menu for full details, or click above to view the page.</div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MegaMenuContent({ 
  section, 
  closeMenu,
  getSectionPath
}: { 
  section: NavSection; 
  closeMenu: () => void;
  getSectionPath: (s: NavSection) => string;
}) {
  const getBorderColor = () => {
    switch (section) {
      case "Prabhupada": return "border-t-[var(--color-section-prabhupada)]";
      case "Library": return "border-t-[var(--color-section-library)]";
      case "Festivals": return "border-t-[var(--color-section-festivals)]";
      case "Gallery": return "border-t-[var(--color-section-gallery)]";
      case "Shop": return "border-t-[var(--color-section-shop)]";
      default: return "border-t-primary";
    }
  };

  const getSectionContent = () => {
    switch (section) {
      case "Prabhupada":
        return (
          <div className="grid grid-cols-3 gap-x-8 gap-y-6">
            <MenuCell icon={<User className="w-5 h-5 text-muted-foreground" />} title="His Life" desc="From Calcutta to New York and beyond." href="/prabhupada#his-life" onClick={closeMenu} />
            <MenuCell icon={<Map className="w-5 h-5 text-muted-foreground" />} title="His Mission" desc="The founding of ISKCON." href="/prabhupada#his-mission" onClick={closeMenu} />
            <MenuCell icon={<Book className="w-5 h-5 text-muted-foreground" />} title="His Books" desc="The Bhaktivedanta purports." href="/prabhupada#his-books" onClick={closeMenu} />
            
            <MenuCell icon={<Users className="w-5 h-5 text-muted-foreground" />} title="His Disciples" desc="Pioneers of the movement." href="/prabhupada#his-disciples" onClick={closeMenu} />
            <MenuCell icon={<Map className="w-5 h-5 text-muted-foreground" />} title="His Travels" desc="Circling the globe fourteen times." href="/prabhupada#his-travels" onClick={closeMenu} />
            <MenuCell icon={<Users2 className="w-5 h-5 text-muted-foreground" />} title="Guru-Parampara" desc="The disciplic succession." href="/prabhupada#guru-parampara" onClick={closeMenu} />
            
            <MenuCell icon={<MessageSquare className="w-5 h-5 text-muted-foreground" />} title="Teachings & Quotes" desc="Essential philosophical instructions." href="/prabhupada#teachings" onClick={closeMenu} />
            <MenuCell icon={<Video className="w-5 h-5 text-muted-foreground" />} title="Audio & Video Archive" desc="Lectures and conversations." href="/prabhupada#archive" onClick={closeMenu} />
            <MenuCell icon={<Mail className="w-5 h-5 text-muted-foreground" />} title="Letters & Correspondence" desc="Personal guidance to devotees." href="/prabhupada#letters" onClick={closeMenu} />
          </div>
        );
      case "Library":
        return (
          <div className="grid grid-cols-4 gap-8">
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-medium text-foreground pb-2 border-b border-border/50">Core Scriptures</h4>
              <ul className="space-y-3">
                <MenuTextLink title="Bhagavad-gita As It Is" href="/library?cat=core" onClick={closeMenu} />
                <MenuTextLink title="Srimad-Bhagavatam" href="/library?cat=core" onClick={closeMenu} />
                <MenuTextLink title="Sri Chaitanya-charitamrita" href="/library?cat=core" onClick={closeMenu} />
                <MenuTextLink title="Sri Isopanisad" href="/library?cat=core" onClick={closeMenu} />
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-medium text-foreground pb-2 border-b border-border/50">Practical Philosophy</h4>
              <ul className="space-y-3">
                <MenuTextLink title="Nectar of Devotion" href="/library?cat=practical" onClick={closeMenu} />
                <MenuTextLink title="Nectar of Instruction" href="/library?cat=practical" onClick={closeMenu} />
                <MenuTextLink title="Raja-Vidya" href="/library?cat=practical" onClick={closeMenu} />
                <MenuTextLink title="Perfect Questions Perfect Answers" href="/library?cat=practical" onClick={closeMenu} />
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-medium text-foreground pb-2 border-b border-border/50">Life & Story</h4>
              <ul className="space-y-3">
                <MenuTextLink title="Krishna Book" href="/library?cat=life" onClick={closeMenu} />
                <MenuTextLink title="Teachings of Lord Caitanya" href="/library?cat=life" onClick={closeMenu} />
                <MenuTextLink title="Easy Journey to Other Planets" href="/library?cat=life" onClick={closeMenu} />
                <MenuTextLink title="Science of Self-Realization" href="/library?cat=life" onClick={closeMenu} />
              </ul>
            </div>
            <div className="space-y-4">
              <h4 className="font-serif text-lg font-medium text-foreground pb-2 border-b border-border/50">Study & Reflection</h4>
              <ul className="space-y-3">
                <MenuTextLink title="Beyond Birth and Death" href="/library?cat=study" onClick={closeMenu} />
                <MenuTextLink title="Elevation to Krishna Consciousness" href="/library?cat=study" onClick={closeMenu} />
                <MenuTextLink title="Path of Perfection" href="/library?cat=study" onClick={closeMenu} />
                <MenuTextLink title="Prabhupada-lilamrta" href="/library?cat=study" onClick={closeMenu} />
              </ul>
            </div>
          </div>
        );
      case "Festivals":
        return (
          <div className="grid grid-cols-3 gap-x-8 gap-y-4">
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Gaura Purnima" desc="Sri Chaitanya Mahaprabhu's appearance." href="/festivals/gaura-purnima" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Sri Krishna Janmashtami" desc="Lord Krishna's appearance day." href="/festivals/janmashtami" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Ratha Yatra" desc="The Festival of Chariots." href="/festivals/ratha-yatra" onClick={closeMenu} />
            
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Radhastami" desc="Srimati Radharani's appearance day." href="/festivals/radhastami" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Govardhan Puja" desc="Honoring Govardhan Hill." href="/festivals/govardhan-puja" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Diwali / Dipavali" desc="The festival of lights." href="/festivals/diwali" onClick={closeMenu} />
            
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Nrisimha Chaturdashi" desc="Lord Nrisimhadeva's appearance." href="/festivals/nrisimha-chaturdashi" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Rama Navami" desc="Lord Ramachandra's appearance." href="/festivals/rama-navami" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Vyasa-Puja" desc="The spiritual master's appearance." href="/festivals/vyasa-puja" onClick={closeMenu} />
            
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Jhulan Yatra" desc="The Swing Festival." href="/festivals/jhulan-yatra" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Snana Yatra" desc="The Deities' bathing ceremony." href="/festivals/snana-yatra" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-5 h-5 text-muted-foreground" />} title="Panihati Chida-Dahi Utsav" desc="The flat-rice-and-yogurt festival." href="/festivals/panihati" onClick={closeMenu} />
          </div>
        );
      case "Gallery":
        return (
          <div className="grid grid-cols-2 gap-x-12 gap-y-6 max-w-3xl">
            <MenuCell icon={<Camera className="w-5 h-5 text-muted-foreground" />} title="Festival Photography" desc="Joyous celebrations and vibrant scenes." href="/gallery?category=festival-photography" onClick={closeMenu} />
            <MenuCell icon={<ImageIcon className="w-5 h-5 text-muted-foreground" />} title="Deity Darshan" desc="The beautiful forms of the Lord." href="/gallery?category=deity-darshan" onClick={closeMenu} />
            
            <MenuCell icon={<Users className="w-5 h-5 text-muted-foreground" />} title="Devotee Life & Kirtan" desc="Congregational chanting and community." href="/gallery?category=devotee-life-kirtan" onClick={closeMenu} />
            <MenuCell icon={<ShieldCheck className="w-5 h-5 text-muted-foreground" />} title="Temple Architecture" desc="Sacred spaces around the world." href="/gallery?category=temple-architecture" onClick={closeMenu} />
            
            <MenuCell icon={<Film className="w-5 h-5 text-muted-foreground" />} title="Video Highlights" desc="Lectures, kirtans, and tours." href="/gallery?category=video-highlights" onClick={closeMenu} />
            <MenuCell icon={<User className="w-5 h-5 text-muted-foreground" />} title="Behind the Scenes" desc="Service and preparation." href="/gallery?category=behind-the-scenes" onClick={closeMenu} />
          </div>
        );
      case "Shop":
        return (
          <div className="grid grid-cols-2 gap-x-12 gap-y-6 max-w-3xl">
            <MenuCell icon={<BookOpen className="w-5 h-5 text-muted-foreground" />} title="Books" desc="Vedic literature and philosophy." href="/shop?cat=books" onClick={closeMenu} />
            <MenuCell icon={<Speaker className="w-5 h-5 text-muted-foreground" />} title="Deity Paraphernalia" desc="Items for home worship." href="/shop?cat=deity" onClick={closeMenu} />
            
            <MenuCell icon={<ShoppingBag className="w-5 h-5 text-muted-foreground" />} title="Japa & Meditation" desc="Beads, bags, and meditation aids." href="/shop?cat=japa" onClick={closeMenu} />
            <MenuCell icon={<ShoppingBag className="w-5 h-5 text-muted-foreground" />} title="Prasadam & Incense" desc="Scents and sanctified items." href="/shop?cat=incense" onClick={closeMenu} />
            
            <MenuCell icon={<Shirt className="w-5 h-5 text-muted-foreground" />} title="Apparel" desc="Devotional clothing." href="/shop?cat=apparel" onClick={closeMenu} />
            <MenuCell icon={<Music className="w-5 h-5 text-muted-foreground" />} title="Music & Audio" desc="Kirtan and lecture recordings." href="/shop?cat=music" onClick={closeMenu} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn("border-t-4", getBorderColor())}>
      <div className="max-w-7xl mx-auto px-6 py-10 relative">
        {getSectionContent()}
        <div className="mt-8 pt-4 border-t border-border/40 text-right">
          <Link 
            href={getSectionPath(section)} 
            className="text-sm font-medium text-primary hover:underline underline-offset-4 inline-flex items-center"
            onClick={closeMenu}
          >
            {section === "Library" ? "Browse the full library" : `View all in ${section}`} <ArrowRight className="w-4 h-4 ml-1" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MenuCell({ icon, title, desc, href, onClick }: { icon: React.ReactNode, title: string, desc: string, href: string, onClick: () => void }) {
  return (
    <Link href={href} className="group flex items-start gap-4 hover:bg-muted/50 p-3 -m-3 rounded transition-colors" onClick={onClick}>
      <div className="mt-0.5 shrink-0 bg-background border border-border p-2 rounded-sm shadow-sm group-hover:border-primary/50 transition-colors">
        {icon}
      </div>
      <div>
        <div className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">{title}</div>
        <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
      </div>
    </Link>
  );
}

function MenuTextLink({ title, href, onClick }: { title: string, href: string, onClick: () => void }) {
  return (
    <li>
      <Link href={href} className="text-sm text-foreground hover:text-primary transition-colors block" onClick={onClick}>
        {title}
      </Link>
    </li>
  );
}
