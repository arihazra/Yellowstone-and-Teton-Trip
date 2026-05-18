'use client';

import { Car, MapPin, Calendar, Zap, Mountain, Tent } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { TRIP_STATS } from '@/lib/trip-data';

export default function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      {/* Background gradient layers */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(217,119,6,0.15),transparent_60%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_rgba(20,184,166,0.1),transparent_60%)]" />
      
      {/* Decorative mountain silhouette */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 200" className="w-full h-auto text-emerald-950/30" preserveAspectRatio="none">
          <path fill="currentColor" d="M0,200 L0,120 L120,60 L240,100 L360,40 L480,90 L600,20 L720,80 L840,30 L960,70 L1080,10 L1200,60 L1320,40 L1440,80 L1440,200 Z" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 pt-24 pb-16 sm:pt-32 sm:pb-24">
        <div className="text-center">
          {/* Badge */}
          <Badge className="bg-amber-500/20 text-amber-300 border-amber-500/30 hover:bg-amber-500/30 mb-6 text-sm px-4 py-1">
            🏔️ Summer 2026 Family Adventure
          </Badge>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-4 tracking-tight">
            Yellowstone &<br />
            <span className="text-amber-400">Grand Teton</span>{' '}
            EV Road Trip
          </h1>

          <p className="text-emerald-200/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10">
            10 days of geysers, wildlife, mountain peaks & electric driving — 
            from Vancouver BC through America&apos;s greatest national parks and back.
          </p>

          {/* Stats grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-3 sm:gap-4 max-w-4xl mx-auto">
            <StatCard icon={<Calendar className="w-4 h-4" />} label="Days" value="10" />
            <StatCard icon={<MapPin className="w-4 h-4" />} label="Distance" value="~3,500 km" />
            <StatCard icon={<Car className="w-4 h-4" />} label="Vehicle" value="Ioniq 9" />
            <StatCard icon={<Zap className="w-4 h-4" />} label="Charges" value="13 stops" />
            <StatCard icon={<Tent className="w-4 h-4" />} label="Camping" value="3 nights" />
            <StatCard icon={<Mountain className="w-4 h-4" />} label="Parks" value="2" />
          </div>

          {/* Date range */}
          <div className="mt-8 flex items-center justify-center gap-3 text-emerald-300/70 text-sm">
            <span>Jul 31</span>
            <div className="w-16 h-px bg-emerald-600/50" />
            <span>Aug 9, 2026</span>
          </div>

          {/* Vehicle info */}
          <div className="mt-6 inline-flex items-center gap-2 bg-emerald-800/40 border border-emerald-700/40 rounded-full px-5 py-2 text-sm text-emerald-200">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="font-medium">{TRIP_STATS.vehicle}</span>
            <span className="text-emerald-400">|</span>
            <span>{TRIP_STATS.range}</span>
            <span className="text-emerald-400">|</span>
            <span>{TRIP_STATS.battery}</span>
          </div>

          {/* Key Optimizations Banner */}
          <div className="mt-8 max-w-3xl mx-auto bg-amber-500/10 border border-amber-500/20 rounded-xl p-4 sm:p-5 text-left">
            <h3 className="text-amber-300 font-bold text-sm mb-3 flex items-center gap-2">
              ✨ Route Optimizations Applied
            </h3>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-amber-400 text-xs mt-0.5 flex-shrink-0">✓</span>
                <p className="text-emerald-100/80 text-xs sm:text-sm">
                  <strong className="text-amber-200">Day 2 in Gardiner</strong> — Hotel near the North Entrance instead of Bozeman, putting you 30 min from Lamar Valley at dawn
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400 text-xs mt-0.5 flex-shrink-0">✓</span>
                <p className="text-emerald-100/80 text-xs sm:text-sm">
                  <strong className="text-amber-200">No double Lamar Valley trip</strong> — Dawn visit from Gardiner on Day 3 eliminates the need for a second trip from Canyon on Day 5
                </p>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-amber-400 text-xs mt-0.5 flex-shrink-0">✓</span>
                <p className="text-emerald-100/80 text-xs sm:text-sm">
                  <strong className="text-amber-200">Salt Lake City added</strong> — Visit the Great Salt Lake + SLC highlights on Day 8, return home by Aug 9, 11 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-emerald-800/30 border border-emerald-700/30 rounded-xl px-3 py-3 sm:px-4 sm:py-4 text-center backdrop-blur-sm">
      <div className="flex items-center justify-center gap-1.5 text-amber-400 mb-1">
        {icon}
      </div>
      <div className="text-white font-bold text-base sm:text-lg">{value}</div>
      <div className="text-emerald-300/60 text-xs">{label}</div>
    </div>
  );
}
