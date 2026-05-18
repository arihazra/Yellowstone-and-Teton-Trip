'use client';

import { useState } from 'react';
import { DAYS } from '@/lib/trip-data';
import DayCard from './DayCard';
import { Button } from '@/components/ui/button';
import { ChevronDown, ChevronUp, MapPin } from 'lucide-react';

export default function ItineraryTimeline() {
  const [allExpanded, setAllExpanded] = useState(false);

  return (
    <section id="itinerary" className="bg-white py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-emerald-100 text-emerald-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <MapPin className="w-4 h-4" />
            Day-by-Day
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-2">
            10-Day Itinerary
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto">
            Optimized route with EV charging built in. Click any day to expand the full timeline.
          </p>
        </div>

        {/* Expand/collapse all */}
        <div className="flex justify-end mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setAllExpanded(!allExpanded)}
            className="text-xs gap-1"
          >
            {allExpanded ? (
              <>
                <ChevronUp className="w-3 h-3" />
                Collapse All
              </>
            ) : (
              <>
                <ChevronDown className="w-3 h-3" />
                Expand All
              </>
            )}
          </Button>
        </div>

        {/* Day cards */}
        <div className="space-y-4">
          {DAYS.map((day) => (
            <DayCard key={day.day} day={day} defaultOpen={allExpanded} />
          ))}
        </div>
      </div>
    </section>
  );
}
