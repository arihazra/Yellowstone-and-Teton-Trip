'use client';

import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Polyline, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import { DAYS, WAYPOINTS, CHARGING_STOPS } from '@/lib/trip-data';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Zap, MapPin } from 'lucide-react';

// Fix default marker icons for Leaflet in Next.js
const defaultIcon = L.icon({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

function createDayIcon(color: string, dayNum: number) {
  return L.divIcon({
    className: 'custom-day-icon',
    html: `<div style="
      background: ${color};
      color: white;
      border-radius: 50%;
      width: 28px;
      height: 28px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 12px;
      border: 2px solid white;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    ">${dayNum}</div>`,
    iconSize: [28, 28],
    iconAnchor: [14, 14],
    popupAnchor: [0, -16],
  });
}

function createChargeIcon() {
  return L.divIcon({
    className: 'custom-charge-icon',
    html: `<div style="
      background: #f59e0b;
      color: #1e293b;
      border-radius: 50%;
      width: 22px;
      height: 22px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: bold;
      font-size: 13px;
      border: 2px solid white;
      box-shadow: 0 2px 6px rgba(0,0,0,0.3);
    ">⚡</div>`,
    iconSize: [22, 22],
    iconAnchor: [11, 11],
    popupAnchor: [0, -14],
  });
}

function FitBounds({ routes }: { routes: typeof DAYS }) {
  const map = useMap();

  useEffect(() => {
    const allPoints = routes.flatMap(d => d.route.map(w => [w.lat, w.lng] as [number, number]));
    if (allPoints.length > 0) {
      const bounds = L.latLngBounds(allPoints);
      map.fitBounds(bounds, { padding: [40, 40] });
    }
  }, [map, routes]);

  return null;
}

export default function TripMap() {
  const [visibleDays, setVisibleDays] = useState<Set<number>>(new Set(DAYS.map(d => d.day)));
  const [showChargers, setShowChargers] = useState(true);

  const toggleDay = (day: number) => {
    setVisibleDays(prev => {
      const next = new Set(prev);
      if (next.has(day)) {
        next.delete(day);
      } else {
        next.add(day);
      }
      return next;
    });
  };

  const selectAll = () => setVisibleDays(new Set(DAYS.map(d => d.day)));
  const selectNone = () => setVisibleDays(new Set());

  return (
    <section id="map" className="bg-stone-50 py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-emerald-900 mb-2">Interactive Route Map</h2>
          <p className="text-stone-600">Toggle each day&apos;s route and charging stops</p>
        </div>

        {/* Day toggles */}
        <div className="mb-4 flex flex-wrap items-center gap-2 justify-center">
          <Button variant="outline" size="sm" onClick={selectAll} className="text-xs h-7">
            All Days
          </Button>
          <Button variant="outline" size="sm" onClick={selectNone} className="text-xs h-7">
            None
          </Button>
          {DAYS.map(d => (
            <button
              key={d.day}
              onClick={() => toggleDay(d.day)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all border ${
                visibleDays.has(d.day)
                  ? 'text-white border-transparent shadow-sm'
                  : 'bg-white text-stone-500 border-stone-200 hover:border-stone-300'
              }`}
              style={visibleDays.has(d.day) ? { backgroundColor: d.color } : {}}
            >
              Day {d.day}
            </button>
          ))}
          <button
            onClick={() => setShowChargers(!showChargers)}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium transition-all border ${
              showChargers
                ? 'bg-amber-500 text-white border-transparent shadow-sm'
                : 'bg-white text-stone-500 border-stone-200 hover:border-stone-300'
            }`}
          >
            <Zap className="w-3 h-3" />
            Chargers
          </button>
        </div>

        {/* Map */}
        <div className="rounded-xl overflow-hidden shadow-lg border border-stone-200" style={{ height: '500px' }}>
          <MapContainer
            center={[45.0, -112.0]}
            zoom={6}
            style={{ height: '100%', width: '100%' }}
            scrollWheelZoom={true}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <FitBounds routes={DAYS} />

            {/* Day routes */}
            {DAYS.map(d => {
              if (!visibleDays.has(d.day)) return null;
              const positions = d.route.map(w => [w.lat, w.lng] as [number, number]);
              return (
                <Polyline
                  key={`route-${d.day}`}
                  positions={positions}
                  pathOptions={{ color: d.color, weight: 4, opacity: 0.8 }}
                />
              );
            })}

            {/* Waypoint markers */}
            {DAYS.map(d => {
              if (!visibleDays.has(d.day)) return null;
              return d.route.map((w, i) => (
                <Marker
                  key={`wp-${d.day}-${i}`}
                  position={[w.lat, w.lng]}
                  icon={createDayIcon(d.color, d.day)}
                >
                  <Popup>
                    <div className="text-center">
                      <div className="font-bold text-sm">{w.name}</div>
                      <Badge variant="outline" className="text-xs mt-1" style={{ borderColor: d.color, color: d.color }}>
                        Day {d.day} — {d.date}
                      </Badge>
                    </div>
                  </Popup>
                </Marker>
              ));
            })}

            {/* Charging markers */}
            {showChargers && CHARGING_STOPS.map((stop, i) => (
              <Marker
                key={`charge-${i}`}
                position={stop.coordinates}
                icon={createChargeIcon()}
              >
                <Popup>
                  <div>
                    <div className="font-bold text-sm flex items-center gap-1">
                      <Zap className="w-3 h-3 text-amber-500" />
                      {stop.location}
                    </div>
                    <div className="text-xs text-gray-600 mt-1">{stop.network} • {stop.speed}</div>
                    <div className="text-xs text-gray-500">~{stop.duration}</div>
                    <Badge variant="outline" className="text-xs mt-1">Day {stop.day}</Badge>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>

        {/* Legend */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-xs text-stone-600">
          {DAYS.map(d => (
            <div key={d.day} className="flex items-center gap-1.5">
              <div className="w-4 h-1.5 rounded-full" style={{ backgroundColor: d.color }} />
              <span>Day {d.day}: {d.title.split('→')[0].trim()}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
