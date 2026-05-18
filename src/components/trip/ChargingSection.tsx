'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CHARGING_STOPS, DAYS } from '@/lib/trip-data';
import { Zap, MapPin, Clock, Gauge, Radio } from 'lucide-react';

export default function ChargingSection() {
  return (
    <section id="charging" className="bg-white py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 bg-amber-100 text-amber-700 rounded-full px-4 py-1.5 text-sm font-medium mb-4">
            <Zap className="w-4 h-4" />
            EV Charging Plan
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-2">
            Charging Stops
          </h2>
          <p className="text-stone-600 max-w-xl mx-auto">
            13 planned charging stops across 4 networks. 
            The Ioniq 9&apos;s 800V architecture means ultra-fast charging on compatible stations.
          </p>
        </div>

        {/* Network summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8 max-w-2xl mx-auto">
          <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-emerald-800">4</div>
            <div className="text-xs text-emerald-600">Networks</div>
          </div>
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-amber-800">13</div>
            <div className="text-xs text-amber-600">Stops</div>
          </div>
          <div className="bg-teal-50 border border-teal-200 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-teal-800">300kW</div>
            <div className="text-xs text-teal-600">Max Speed</div>
          </div>
          <div className="bg-purple-50 border border-purple-200 rounded-xl p-3 text-center">
            <div className="text-2xl font-bold text-purple-800">1</div>
            <div className="text-xs text-purple-600">Free Charger</div>
          </div>
        </div>

        {/* Charging table */}
        <Card className="overflow-hidden border-stone-200">
          <CardHeader className="bg-emerald-900 text-white p-4">
            <CardTitle className="text-base flex items-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              All Charging Stops — Day by Day
            </CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            {/* Desktop table */}
            <div className="hidden sm:block overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-stone-50 border-b border-stone-200">
                    <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Day</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Location</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Network</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Speed</th>
                    <th className="text-left px-4 py-3 text-xs font-semibold text-stone-500 uppercase tracking-wider">Duration</th>
                  </tr>
                </thead>
                <tbody>
                  {CHARGING_STOPS.map((stop, i) => {
                    const dayData = DAYS.find(d => d.day === stop.day);
                    return (
                      <tr key={i} className="border-b border-stone-100 hover:bg-amber-50/30 transition-colors">
                        <td className="px-4 py-3">
                          <div
                            className="inline-flex items-center justify-center w-7 h-7 rounded-full text-white text-xs font-bold"
                            style={{ backgroundColor: dayData?.color || '#059669' }}
                          >
                            {stop.day}
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <MapPin className="w-3.5 h-3.5 text-stone-400" />
                            <span className="text-sm font-medium text-stone-900">{stop.location}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <Radio className="w-3.5 h-3.5 text-stone-400" />
                            <span className="text-sm text-stone-700">{stop.network}</span>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <Gauge className="w-3.5 h-3.5 text-stone-400" />
                            <Badge variant={stop.speed === '7kW' ? 'secondary' : 'outline'} className="text-xs">
                              {stop.speed}
                            </Badge>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex items-center gap-1.5">
                            <Clock className="w-3.5 h-3.5 text-stone-400" />
                            <span className="text-sm text-stone-700">{stop.duration}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Mobile cards */}
            <div className="sm:hidden divide-y divide-stone-100">
              {CHARGING_STOPS.map((stop, i) => {
                const dayData = DAYS.find(d => d.day === stop.day);
                return (
                  <div key={i} className="p-4">
                    <div className="flex items-start gap-3">
                      <div
                        className="flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold"
                        style={{ backgroundColor: dayData?.color || '#059669' }}
                      >
                        {stop.day}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-sm text-stone-900 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-stone-400" />
                          {stop.location}
                        </div>
                        <div className="flex flex-wrap gap-2 mt-1.5">
                          <Badge variant="outline" className="text-xs">
                            <Radio className="w-3 h-3 mr-1" />
                            {stop.network}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <Gauge className="w-3 h-3 mr-1" />
                            {stop.speed}
                          </Badge>
                          <Badge variant="outline" className="text-xs">
                            <Clock className="w-3 h-3 mr-1" />
                            {stop.duration}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
