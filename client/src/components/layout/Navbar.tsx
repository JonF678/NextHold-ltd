import { Link, useLocation } from "wouter";
import { Menu, X, Phone, ArrowRight } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import logoImg from "@assets/ChatGPT_Image_Dec_25,_2025,_07_50_55_PM_1766692265388.png";

export function Navbar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/services", label: "Services" },
    { href: "/about", label: "About" },
    { href: "/clients", label: "Industries" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-white/95 backdrop-blur-md border-border/40 py-2 shadow-sm" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2">
            <img src={logoImg} alt="NEXHOLD Facilities" className="h-24 md:h-32 lg:h-40 w-auto transition-all duration-300 drop-shadow-sm" />
          </a>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-primary relative group",
                  location === link.href ? "text-primary" : "text-muted-foreground"
                )}
              >
                {link.label}
                <span className={cn(
                  "absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full",
                   location === link.href ? "w-full" : ""
                )} />
              </a>
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <a href="tel:+233248526794" className="text-sm font-bold text-foreground flex items-center gap-2 hover:text-primary transition-colors">
            <Phone className="w-4 h-4" />
            +233 (0)248 526 794
          </a>
          <Link href="/contact">
            <Button size="lg" className="rounded-none bg-primary hover:bg-primary/90 font-bold px-8">
              Request Service <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-border p-4 flex flex-col gap-4 shadow-lg animate-in slide-in-from-top-5">
          {navLinks.map((link) => (
            <Link key={link.href} href={link.href}>
              <a
                className={cn(
                  "text-lg font-medium p-2 block",
                  location === link.href ? "text-primary bg-primary/5" : "text-foreground"
                )}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </a>
            </Link>
          ))}
          <div className="pt-4 border-t border-border mt-2">
             <a href="tel:+233248526794" className="flex items-center gap-2 text-foreground p-2 mb-4">
               <Phone className="w-4 h-4" /> +233 (0)248 526 794
             </a>
             <Link href="/contact">
               <Button className="w-full rounded-none">Request Service</Button>
             </Link>
          </div>
        </div>
      )}
    </header>
  );
}
