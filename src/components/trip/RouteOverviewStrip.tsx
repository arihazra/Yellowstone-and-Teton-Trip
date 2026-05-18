'use client';

import { DAYS } from '@/lib/trip-data';
import { ChevronRight } from 'lucide-react';

export default function RouteOverviewStrip() {
  // Get key stops from each day
  const keyStops = DAYS.map(d => ({
    day: d.day,
    title: d.title,
    overnight: d.overnight,
    overnightType: d.overnightType,
    color: d.color,
    date: d.date,
  }));

  return (
    <div className="bg-white border-y border-stone-200 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-4 text-center">
          Route Overview — 10 Days
        </h3>
        <div className="overflow-x-auto pb-2 -mx-4 px-4 scrollbar-thin">
          <div className="flex items-center gap-1 min-w-max">
            {keyStops.map((stop, i) => (
              <div key={stop.day} className="flex items-center gap-1">
                <div
                  className="flex flex-col items-center px-3 py-2 rounded-lg border min-w-[90px] sm:min-w-[120px] hover:shadow-sm transition-shadow"
                  style={{ borderColor: stop.color + '40' }}
                >
                  <div
                    className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold mb-1"
                    style={{ backgroundColor: stop.color }}
                  >
                    {stop.day}
                  </div>
                  <span className="text-[10px] text-stone-400 font-medium">{stop.date}</span>
                  <span className="text-xs font-semibold text-stone-800 text-center leading-tight mt-0.5">
                    {stop.overnight}
                  </span>
                  <span className="text-[10px] text-stone-400">
                    {stop.overnightType === 'camping' ? '🏕️' : stop.day === 10 ? '🏠' : '🏨'}
                  </span>
                </div>
                {i < keyStops.length - 1 && (
                  <ChevronRight className="w-4 h-4 text-stone-300 flex-shrink-0" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
