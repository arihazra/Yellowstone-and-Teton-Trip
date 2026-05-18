/* HeroSection - full-bleed hero with the Yellowstone image */
import { ChevronDown, MapPin, Calendar, Users, Zap } from "lucide-react";

const HERO_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663668405108/GDTBCRZBG9jPcDRLxBLBCu/hero_yellowstone-RxhnAyYonLrmKV9CzBP9qm.webp";

export default function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-end overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      {/* Gradient overlay - dark at bottom for text legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Content */}
      <div className="relative container pb-20 pt-32">
        <div className="max-w-3xl">
          <p className="text-amber-400 text-xs font-bold tracking-widest uppercase mb-3" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Family Road Trip · July 31 – August 8, 2026
          </p>
          <h1
            className="text-5xl md:text-7xl font-black text-white leading-none mb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Yellowstone
            <br />
            <span className="text-amber-400">&amp; Grand Teton</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl font-light max-w-xl mb-8" style={{ fontFamily: "Merriweather, serif" }}>
            A complete hour-by-hour road trip itinerary from Vancouver, BC — crafted for a family of four in an Ioniq 9 Calligraphy Edition.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap gap-3">
            {[
              { icon: Calendar, label: "9 Days", sub: "Jul 31 – Aug 8" },
              { icon: Users, label: "Family of 4", sub: "Ioniq 9 AWD" },
              { icon: MapPin, label: "2 Parks", sub: "Yellowstone + Teton" },
              { icon: Zap, label: "EV Optimized", sub: "~300mi range" },
            ].map(({ icon: Icon, label, sub }) => (
              <div
                key={label}
                className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg px-4 py-2.5"
              >
                <Icon className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <div>
                  <div className="text-white text-sm font-bold leading-none" style={{ fontFamily: "Montserrat, sans-serif" }}>{label}</div>
                  <div className="text-white/60 text-xs mt-0.5">{sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#overview"
        className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white/60 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
}
