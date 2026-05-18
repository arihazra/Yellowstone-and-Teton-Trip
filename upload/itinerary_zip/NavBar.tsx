/* NavBar - sticky top navigation with smooth scroll links */
import { useState, useEffect } from "react";
import { Menu, X, Mountain } from "lucide-react";

const navLinks = [
  { label: "Itinerary", href: "#itinerary" },
  { label: "Hikes", href: "#hikes" },
  { label: "Hidden Gems", href: "#hidden-gems" },
  { label: "Dining", href: "#restaurants" },
  { label: "Charging", href: "#charging" },
  { label: "Expenses", href: "#expenses" },
  { label: "Packing", href: "#packing" },
];

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container flex items-center justify-between h-16">
        <a href="#" className="flex items-center gap-2 font-bold text-primary" style={{ fontFamily: "Montserrat, sans-serif" }}>
          <Mountain className="w-5 h-5" />
          <span className={`text-sm font-bold tracking-wide ${scrolled ? "text-primary" : "text-white"}`}>
            YNP Road Trip 2026
          </span>
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-xs font-semibold tracking-wider uppercase transition-colors hover:text-primary ${
                scrolled ? "text-foreground/70" : "text-white/80 hover:text-white"
              }`}
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className={`md:hidden p-2 ${scrolled ? "text-foreground" : "text-white"}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-b border-border shadow-lg">
          <div className="container py-4 flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-semibold text-foreground/70 hover:text-primary py-1"
                style={{ fontFamily: "Montserrat, sans-serif" }}
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
