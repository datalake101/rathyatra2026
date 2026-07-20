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
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    setOpenSection(null);
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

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
      timeoutRef.current = window.setTimeout(() => {
        setOpenSection(section);
      }, 120);
    } else {
      setOpenSection(null);
    }
  };

  const handleMouseLeave = () => {
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      setOpenSection(null);
    }, 300);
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
      className={cn(
        "sticky top-0 z-50 w-full bg-background transition-all duration-[600ms]",
        scrolled ? "shadow-nav" : "[box-shadow:0_2px_16px_rgba(0,0,0,0.45)]"
      )}
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-7xl mx-auto px-6 h-14 md:h-[72px] flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <img
            src={`${import.meta.env.BASE_URL}iskcon-lotus.svg`}
            alt="ISKCON Ottawa"
            className="h-9 w-auto text-primary transition-all duration-700"
            style={{ filter: 'brightness(0) saturate(100%) invert(68%) sepia(40%) saturate(600%) hue-rotate(5deg) brightness(95%)' }}
          />
          <span className="font-display text-sm tracking-[0.3em] uppercase text-foreground/70 group-hover:text-foreground transition-colors duration-[600ms]">
            ISKCON Ottawa
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center h-full gap-8">
          {navLinks.map((link) => {
            const active = isActive(link.path) || openSection === link.label;
            return (
              <div
                key={link.label}
                className="h-full flex items-center relative"
                onMouseEnter={() => handleMouseEnter(link.label)}
              >
                <Link
                  href={link.path}
                  aria-expanded={link.label !== "Home" ? openSection === link.label : undefined}
                  aria-controls={link.label !== "Home" ? `mega-menu-${link.label}` : undefined}
                  onClick={() => setOpenSection(null)}
                  className={cn(
                    "font-sans font-light text-[13px] tracking-[0.12em] uppercase h-full flex items-center px-1 focus-visible:outline-none relative",
                    "transition-colors duration-[600ms]",
                    active ? "text-foreground" : "text-foreground/60 hover:text-foreground"
                  )}
                >
                  {link.label}
                  {/* Gold underline indicator */}
                  <span
                    className={cn(
                      "absolute bottom-0 left-0 right-0 h-[2px] bg-primary transition-opacity duration-[600ms]",
                      active ? "opacity-100" : "opacity-0"
                    )}
                  />
                </Link>
              </div>
            );
          })}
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
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
              className="w-full bg-card border-t border-border border-b-2 border-b-primary shadow-xl pointer-events-auto relative"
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
            className="md:hidden border-b border-border bg-card overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col space-y-6">
              {navLinks.map((link) => (
                <div key={link.label} className="border-b border-border/50 pb-4 last:border-0 last:pb-0">
                  {link.label === "Home" ? (
                    <Link href={link.path} className="text-xl font-display font-light block tracking-wide" onClick={() => setIsMobileMenuOpen(false)}>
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
        <span className="text-xl font-display font-light tracking-wide">{label}</span>
        <span className="text-xl font-light text-primary">{isOpen ? "−" : "+"}</span>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <div className="py-4 pl-4 mt-2" style={{ boxShadow: "inset 3px 0 0 hsl(43 52% 52% / 0.4)" }}>
              <div className="space-y-4 mb-4">
                {label === "Prabhupada" && (
                  <>
                    <Link href="/prabhupada/his-life" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>His Life</Link>
                    <Link href="/prabhupada/his-mission" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>His Mission</Link>
                    <Link href="/prabhupada/his-books" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>His Books</Link>
                    <Link href="/prabhupada/his-disciples" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>His Disciples</Link>
                    <Link href="/prabhupada/his-travels" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>His Travels</Link>
                    <Link href="/prabhupada/guru-parampara" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Guru-Parampara</Link>
                    <Link href="/prabhupada/teachings" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Teachings & Quotes</Link>
                    <Link href="/prabhupada/archive" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Audio Archive</Link>
                    <Link href="/prabhupada/letters" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Correspondence</Link>
                  </>
                )}
                {label === "Library" && (
                  <>
                    <Link href="/library/bhagavad-gita-as-it-is" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Bhagavad-gita As It Is</Link>
                    <Link href="/library/srimad-bhagavatam" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Srimad-Bhagavatam</Link>
                    <Link href="/library/sri-chaitanya-charitamrita" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Sri Chaitanya-charitamrita</Link>
                    <Link href="/library/sri-isopanisad" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Sri Isopanisad</Link>
                    <Link href="/library/nectar-of-devotion" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Nectar of Devotion</Link>
                  </>
                )}
                {label === "Festivals" && (
                  <>
                    <Link href="/festivals/gaura-purnima" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Gaura Purnima</Link>
                    <Link href="/festivals/janmashtami" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Sri Krishna Janmashtami</Link>
                    <Link href="/festivals/ratha-yatra" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Ratha Yatra</Link>
                    <Link href="/festivals/radhastami" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Radhastami</Link>
                    <Link href="/festivals/diwali" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Diwali / Dipavali</Link>
                  </>
                )}
                {label === "Gallery" && (
                  <>
                    <Link href="/gallery/festival-photography" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Festival Photography</Link>
                    <Link href="/gallery/deity-darshan" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Deity Darshan</Link>
                    <Link href="/gallery/devotee-life-kirtan" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Devotee Life & Kirtan</Link>
                    <Link href="/gallery/temple-architecture" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Temple Architecture</Link>
                    <Link href="/gallery/video-highlights" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Video Highlights</Link>
                    <Link href="/gallery/behind-the-scenes" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Behind the Scenes</Link>
                  </>
                )}
                {label === "Shop" && (
                  <>
                    <Link href="/shop/books" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Books</Link>
                    <Link href="/shop/deity-paraphernalia" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Deity Paraphernalia</Link>
                    <Link href="/shop/japa-meditation" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Japa & Meditation</Link>
                    <Link href="/shop/prasadam-incense" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Prasadam & Incense</Link>
                    <Link href="/shop/apparel" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Apparel</Link>
                    <Link href="/shop/music-audio" className="block text-foreground/80 hover:text-primary font-sans font-light text-[13px] tracking-wide" onClick={closeMenu}>Music & Audio</Link>
                  </>
                )}
              </div>
              <Link href={getSectionPath(label)} className="text-primary font-sans font-light text-[13px] tracking-widest uppercase flex items-center mb-4" onClick={closeMenu}>
                Visit {label} Overview <ArrowRight className="w-4 h-4 ml-2" />
              </Link>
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
  const getSectionContent = () => {
    switch (section) {
      case "Prabhupada":
        return (
          <div className="grid grid-cols-3 gap-x-12 gap-y-8">
            <MenuCell icon={<User className="w-4 h-4" />} title="His Life" desc="From Calcutta to New York and beyond." href="/prabhupada/his-life" onClick={closeMenu} />
            <MenuCell icon={<Map className="w-4 h-4" />} title="His Mission" desc="The founding of ISKCON." href="/prabhupada/his-mission" onClick={closeMenu} />
            <MenuCell icon={<Book className="w-4 h-4" />} title="His Books" desc="The Bhaktivedanta purports." href="/prabhupada/his-books" onClick={closeMenu} />
            
            <MenuCell icon={<Users className="w-4 h-4" />} title="His Disciples" desc="Pioneers of the movement." href="/prabhupada/his-disciples" onClick={closeMenu} />
            <MenuCell icon={<Map className="w-4 h-4" />} title="His Travels" desc="Circling the globe fourteen times." href="/prabhupada/his-travels" onClick={closeMenu} />
            <MenuCell icon={<Users2 className="w-4 h-4" />} title="Guru-Parampara" desc="The disciplic succession." href="/prabhupada/guru-parampara" onClick={closeMenu} />
            
            <MenuCell icon={<MessageSquare className="w-4 h-4" />} title="Teachings & Quotes" desc="Essential philosophical instructions." href="/prabhupada/teachings" onClick={closeMenu} />
            <MenuCell icon={<Video className="w-4 h-4" />} title="Audio Archive" desc="Lectures and conversations." href="/prabhupada/archive" onClick={closeMenu} />
            <MenuCell icon={<Mail className="w-4 h-4" />} title="Correspondence" desc="Personal guidance to devotees." href="/prabhupada/letters" onClick={closeMenu} />
          </div>
        );
      case "Library":
        return (
          <div className="grid grid-cols-4 gap-12">
            <div className="space-y-6">
              <h4 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary pb-4 relative">
                Core Scriptures
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border/30" />
              </h4>
              <ul className="space-y-4">
                <MenuTextLink title="Bhagavad-gita As It Is" href="/library/bhagavad-gita-as-it-is" onClick={closeMenu} />
                <MenuTextLink title="Srimad-Bhagavatam" href="/library/srimad-bhagavatam" onClick={closeMenu} />
                <MenuTextLink title="Sri Chaitanya-charitamrita" href="/library/sri-chaitanya-charitamrita" onClick={closeMenu} />
                <MenuTextLink title="Sri Isopanisad" href="/library/sri-isopanisad" onClick={closeMenu} />
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary pb-4 relative">
                Practical Philosophy
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border/30" />
              </h4>
              <ul className="space-y-4">
                <MenuTextLink title="Nectar of Devotion" href="/library/nectar-of-devotion" onClick={closeMenu} />
                <MenuTextLink title="Nectar of Instruction" href="/library/nectar-of-instruction" onClick={closeMenu} />
                <MenuTextLink title="Raja-Vidya" href="/library/raja-vidya" onClick={closeMenu} />
                <MenuTextLink title="Perfect Questions Perfect Answers" href="/library/perfect-questions-perfect-answers" onClick={closeMenu} />
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary pb-4 relative">
                Life & Story
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border/30" />
              </h4>
              <ul className="space-y-4">
                <MenuTextLink title="Krishna Book" href="/library/krishna-book" onClick={closeMenu} />
                <MenuTextLink title="Teachings of Lord Caitanya" href="/library/teachings-of-lord-caitanya" onClick={closeMenu} />
                <MenuTextLink title="Easy Journey to Other Planets" href="/library/easy-journey-to-other-planets" onClick={closeMenu} />
                <MenuTextLink title="Science of Self-Realization" href="/library/science-of-self-realization" onClick={closeMenu} />
              </ul>
            </div>
            <div className="space-y-6">
              <h4 className="font-sans font-light text-[11px] tracking-[0.3em] uppercase text-primary pb-4 relative">
                Study & Reflection
                <div className="absolute bottom-0 left-0 w-full h-[1px] bg-border/30" />
              </h4>
              <ul className="space-y-4">
                <MenuTextLink title="Beyond Birth and Death" href="/library/beyond-birth-and-death" onClick={closeMenu} />
                <MenuTextLink title="Elevation to Krishna Consciousness" href="/library/elevation-to-krishna-consciousness" onClick={closeMenu} />
                <MenuTextLink title="Path of Perfection" href="/library/path-of-perfection" onClick={closeMenu} />
                <MenuTextLink title="Prabhupada-lilamrta" href="/library/prabhupada-lilamrta" onClick={closeMenu} />
              </ul>
            </div>
          </div>
        );
      case "Festivals":
        return (
          <div className="grid grid-cols-3 gap-x-12 gap-y-6">
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Gaura Purnima" desc="Sri Chaitanya Mahaprabhu's appearance." href="/festivals/gaura-purnima" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Sri Krishna Janmashtami" desc="Lord Krishna's appearance day." href="/festivals/janmashtami" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Ratha Yatra" desc="The Festival of Chariots." href="/festivals/ratha-yatra" onClick={closeMenu} />
            
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Radhastami" desc="Srimati Radharani's appearance day." href="/festivals/radhastami" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Govardhan Puja" desc="Honoring Govardhan Hill." href="/festivals/govardhan-puja" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Diwali / Dipavali" desc="The festival of lights." href="/festivals/diwali" onClick={closeMenu} />
            
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Nrisimha Chaturdashi" desc="Lord Nrisimhadeva's appearance." href="/festivals/nrisimha-chaturdashi" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Rama Navami" desc="Lord Ramachandra's appearance." href="/festivals/rama-navami" onClick={closeMenu} />
            <MenuCell icon={<CalendarDays className="w-4 h-4" />} title="Vyasa-Puja" desc="The spiritual master's appearance." href="/festivals/vyasa-puja" onClick={closeMenu} />
          </div>
        );
      case "Gallery":
        return (
          <div className="grid grid-cols-2 gap-x-16 gap-y-8 max-w-4xl">
            <MenuCell icon={<Camera className="w-4 h-4" />} title="Festival Photography" desc="Joyous celebrations and vibrant scenes." href="/gallery/festival-photography" onClick={closeMenu} />
            <MenuCell icon={<ImageIcon className="w-4 h-4" />} title="Deity Darshan" desc="The beautiful forms of the Lord." href="/gallery/deity-darshan" onClick={closeMenu} />
            
            <MenuCell icon={<Users className="w-4 h-4" />} title="Devotee Life & Kirtan" desc="Congregational chanting and community." href="/gallery/devotee-life-kirtan" onClick={closeMenu} />
            <MenuCell icon={<ShieldCheck className="w-4 h-4" />} title="Temple Architecture" desc="Sacred spaces around the world." href="/gallery/temple-architecture" onClick={closeMenu} />
            
            <MenuCell icon={<Film className="w-4 h-4" />} title="Video Highlights" desc="Lectures, kirtans, and tours." href="/gallery/video-highlights" onClick={closeMenu} />
            <MenuCell icon={<User className="w-4 h-4" />} title="Behind the Scenes" desc="Service and preparation." href="/gallery/behind-the-scenes" onClick={closeMenu} />
          </div>
        );
      case "Shop":
        return (
          <div className="grid grid-cols-2 gap-x-16 gap-y-8 max-w-4xl">
            <MenuCell icon={<BookOpen className="w-4 h-4" />} title="Books" desc="Vedic literature and philosophy." href="/shop/books" onClick={closeMenu} />
            <MenuCell icon={<Speaker className="w-4 h-4" />} title="Deity Paraphernalia" desc="Items for home worship." href="/shop/deity-paraphernalia" onClick={closeMenu} />
            
            <MenuCell icon={<ShoppingBag className="w-4 h-4" />} title="Japa & Meditation" desc="Beads, bags, and meditation aids." href="/shop/japa-meditation" onClick={closeMenu} />
            <MenuCell icon={<ShoppingBag className="w-4 h-4" />} title="Prasadam & Incense" desc="Scents and sanctified items." href="/shop/prasadam-incense" onClick={closeMenu} />
            
            <MenuCell icon={<Shirt className="w-4 h-4" />} title="Apparel" desc="Devotional clothing." href="/shop/apparel" onClick={closeMenu} />
            <MenuCell icon={<Music className="w-4 h-4" />} title="Music & Audio" desc="Kirtan and lecture recordings." href="/shop/music-audio" onClick={closeMenu} />
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-7xl mx-auto px-[80px] py-12 relative">
        {getSectionContent()}
        <div className="mt-12 pt-6 border-t border-border/50 text-right">
          <Link 
            href={getSectionPath(section)} 
            className="text-[13px] font-sans font-light tracking-widest uppercase text-primary hover:text-primary/80 transition-colors inline-flex items-center"
            onClick={closeMenu}
          >
            {section === "Library" ? "Browse the full library" : `View all in ${section}`} <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function MenuCell({ icon, title, desc, href, onClick }: { icon: React.ReactNode, title: string, desc: string, href: string, onClick: () => void }) {
  return (
    <Link href={href} className="group flex items-start gap-5 p-4 -m-4 transition-all duration-500 border-l border-transparent hover:border-primary hover:bg-muted/30" onClick={onClick}>
      <div className="mt-1 shrink-0 text-muted-foreground group-hover:text-primary transition-colors duration-500">
        {icon}
      </div>
      <div>
        <div className="font-display text-2xl font-light text-foreground/70 group-hover:text-primary transition-colors duration-500 mb-1">{title}</div>
        <div className="text-sm text-muted-foreground group-hover:text-foreground/80 transition-colors duration-500">{desc}</div>
      </div>
    </Link>
  );
}

function MenuTextLink({ title, href, onClick }: { title: string, href: string, onClick: () => void }) {
  return (
    <li>
      <Link href={href} className="font-display text-xl font-light text-foreground/70 hover:text-primary transition-colors duration-500 block" onClick={onClick}>
        {title}
      </Link>
    </li>
  );
}
