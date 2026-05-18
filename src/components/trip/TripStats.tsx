'use client';

import { TRIP_STATS, DAYS } from '@/lib/trip-data';
import { Car, Zap, Tent, Hotel, Home, DollarSign, MapPin, Calendar, Lightbulb } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function TripStats() {
  const tips = [
    'Download offline maps for Yellowstone — cell service is very limited in the park',
    'Bear spray is ESSENTIAL for hikes — rent or buy at Canyon Village',
    'Charge to 100% every night when possible — eliminates range anxiety',
    'Canyon Campground free L2 charger is a game-changer for 3 nights of camping',
    'Lamar Valley at dawn is worth every minute of lost sleep — wolves, bison, bears!',
    'Pack dry ice from Costco — keeps frozen food solid for 2-3 days',
    'Paradise Valley drive from Bozeman to Gardiner is stunning at golden hour',
    'Arrive at Old Faithful 30 min before predicted eruption for a good spot',
    'Grand Prismatic Overlook Trail gives THE best view — better than the boardwalk',
    'Peace Arch border crossing typically has shorter waits than other crossings',
  ];

  return (
    <section id="stats" className="bg-emerald-900 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-10">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-2">Trip at a Glance</h2>
          <p className="text-emerald-200/70">Key numbers and essential tips for the road</p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4 mb-10">
          <StatCard icon={<MapPin className="w-5 h-5" />} label="Total Distance" value={TRIP_STATS.totalDistance} />
          <StatCard icon={<Calendar className="w-5 h-5" />} label="Trip Duration" value={`${TRIP_STATS.totalDays} days`} />
          <StatCard icon={<Zap className="w-5 h-5" />} label="Charging Stops" value={`${TRIP_STATS.totalChargingStops} stops`} />
          <StatCard icon={<Car className="w-5 h-5" />} label="Vehicle" value="Ioniq 9 AWD" />
          <StatCard icon={<Tent className="w-5 h-5" />} label="Camping" value={`${TRIP_STATS.campingNights} nights`} />
          <StatCard icon={<Hotel className="w-5 h-5" />} label="Hotels" value={`${TRIP_STATS.hotelNights} nights`} />
          <StatCard icon={<Home className="w-5 h-5" />} label="Return Home" value="1 night" />
          <StatCard icon={<DollarSign className="w-5 h-5" />} label="Est. Charging" value={TRIP_STATS.estimatedChargingCost} />
        </div>

        {/* Budget overview */}
        <div className="bg-emerald-800/50 border border-emerald-700/50 rounded-xl p-6 mb-10">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-amber-400" />
            Estimated Budget
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <BudgetItem label="Charging" value={TRIP_STATS.estimatedChargingCost} />
            <BudgetItem label="Lodging" value={TRIP_STATS.estimatedLodging} />
            <BudgetItem label="Food" value={TRIP_STATS.estimatedFood} />
            <BudgetItem label="Total" value={TRIP_STATS.estimatedTotal} highlight />
          </div>
        </div>

        {/* Tips */}
        <div className="bg-emerald-800/30 border border-emerald-700/30 rounded-xl p-6">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
            <Lightbulb className="w-5 h-5 text-amber-400" />
            Essential Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {tips.map((tip, i) => (
              <div key={i} className="flex gap-3 items-start">
                <span className="flex-shrink-0 w-6 h-6 rounded-full bg-amber-500/20 text-amber-300 text-xs font-bold flex items-center justify-center">
                  {i + 1}
                </span>
                <p className="text-sm text-emerald-100/80 leading-relaxed">{tip}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-12 pt-8 border-t border-emerald-700/50 text-center">
          <p className="text-emerald-200/50 text-sm">
            🏔️ Yellowstone & Grand Teton EV Road Trip • Jul 31 – Aug 9, 2026 • {TRIP_STATS.vehicle}
          </p>
        </div>
      </div>
    </section>
  );
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <Card className="bg-emerald-800/40 border-emerald-700/40 hover:bg-emerald-800/60 transition-colors">
      <CardContent className="p-4 text-center">
        <div className="flex justify-center text-amber-400 mb-2">{icon}</div>
        <div className="text-white font-bold text-lg">{value}</div>
        <div className="text-emerald-300/60 text-xs mt-0.5">{label}</div>
      </CardContent>
    </Card>
  );
}

function BudgetItem({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className={`text-center p-3 rounded-lg ${highlight ? 'bg-amber-500/20 border border-amber-500/30' : ''}`}>
      <div className={`text-lg font-bold ${highlight ? 'text-amber-300' : 'text-white'}`}>{value}</div>
      <div className={`text-xs ${highlight ? 'text-amber-400/80' : 'text-emerald-300/60'}`}>{label}</div>
    </div>
  );
}
