/* TripOverview - vehicle specs, route summary, driving rules */
import { Battery, Clock, Route, Gauge, Zap, Shield } from "lucide-react";

const IONIQ_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663668405108/GDTBCRZBG9jPcDRLxBLBCu/ioniq9_road-7bp44ii3D5LNVvUwg2vGUv.webp";

const vehicleSpecs = [
  { icon: Battery, label: "Real-World Range", value: "~300 miles" },
  { icon: Zap, label: "Charge Speed", value: "350 kW DCFC" },
  { icon: Clock, label: "10–80% Charge", value: "~24 minutes" },
  { icon: Gauge, label: "Architecture", value: "800V System" },
];

const drivingRules = [
  { icon: Clock, label: "Max Daily Drive", value: "9 hours/day" },
  { icon: Route, label: "Max Stretch", value: "3 hrs before break" },
  { icon: Battery, label: "Break Duration", value: "1 hr (charge + food)" },
  { icon: Shield, label: "Passengers", value: "Family of 4" },
];

const routeStops = [
  { city: "Vancouver, BC", day: "Jul 31", type: "start" },
  { city: "Seattle / Bellevue, WA", day: "Jul 31", type: "charge" },
  { city: "Spokane, WA", day: "Aug 1", type: "overnight" },
  { city: "Missoula, MT", day: "Aug 1", type: "charge" },
  { city: "Bozeman, MT", day: "Aug 1", type: "charge" },
  { city: "Gardiner, MT", day: "Aug 1", type: "overnight" },
  { city: "Canyon Campground, YNP", day: "Aug 2–4", type: "camp" },
  { city: "Grand Teton NP", day: "Aug 5–6", type: "park" },
  { city: "Missoula, MT", day: "Aug 7", type: "overnight" },
  { city: "Seattle / Bellevue, WA", day: "Aug 7", type: "overnight" },
  { city: "Vancouver, BC", day: "Aug 8", type: "end" },
];

const typeColors: Record<string, string> = {
  start: "bg-green-100 text-green-800 border-green-200",
  end: "bg-green-100 text-green-800 border-green-200",
  charge: "bg-blue-100 text-blue-800 border-blue-200",
  overnight: "bg-amber-100 text-amber-800 border-amber-200",
  camp: "bg-emerald-100 text-emerald-800 border-emerald-200",
  park: "bg-teal-100 text-teal-800 border-teal-200",
};

const typeLabels: Record<string, string> = {
  start: "Start",
  end: "Return",
  charge: "Charge Stop",
  overnight: "Hotel",
  camp: "Camping",
  park: "Park",
};

export default function TripOverview() {
  return (
    <section id="overview" className="py-20 bg-background">
      <div className="container">
        <div className="mb-12">
          <p className="section-label mb-2">Your Vehicle &amp; Route</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Trip Overview
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Vehicle card */}
          <div>
            <div className="rounded-2xl overflow-hidden border border-border shadow-md mb-6">
              <img
                src={IONIQ_IMG}
                alt="Hyundai Ioniq 9 on the road"
                className="w-full h-56 object-cover"
              />
              <div className="p-6 bg-card">
                <h3 className="text-xl font-black mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  2026 Hyundai Ioniq 9
                </h3>
                <p className="text-muted-foreground text-sm mb-5">Calligraphy Edition · All-Wheel Drive</p>
                <div className="grid grid-cols-2 gap-4">
                  {vehicleSpecs.map(({ icon: Icon, label, value }) => (
                    <div key={label} className="flex items-start gap-3">
                      <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-4 h-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-xs text-muted-foreground">{label}</div>
                        <div className="text-sm font-bold text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>{value}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Driving rules */}
            <div className="rounded-xl border border-border bg-card p-6">
              <h4 className="font-black text-sm uppercase tracking-wider mb-4 text-muted-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
                Driving Constraints
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {drivingRules.map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex items-start gap-3">
                    <div className="w-7 h-7 rounded-md bg-amber-50 border border-amber-200 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-3.5 h-3.5 text-amber-600" />
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground">{label}</div>
                      <div className="text-sm font-bold" style={{ fontFamily: "Montserrat, sans-serif" }}>{value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Route timeline */}
          <div>
            <h3 className="text-lg font-black mb-5" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Route Waypoints
            </h3>
            <div className="relative">
              {/* Vertical line */}
              <div className="absolute left-3 top-4 bottom-4 w-0.5 bg-border" />
              <div className="space-y-3">
                {routeStops.map((stop, i) => (
                  <div key={i} className="flex items-center gap-4 pl-8 relative">
                    {/* Dot */}
                    <div
                      className={`absolute left-0 w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                        stop.type === "start" || stop.type === "end"
                          ? "bg-primary border-primary text-white"
                          : stop.type === "camp" || stop.type === "park"
                          ? "bg-emerald-500 border-emerald-500 text-white"
                          : "bg-white border-border text-muted-foreground"
                      }`}
                      style={{ fontFamily: "Montserrat, sans-serif" }}
                    >
                      {i + 1}
                    </div>
                    <div className="flex-1 flex items-center justify-between bg-card rounded-lg border border-border px-4 py-2.5">
                      <div>
                        <div className="text-sm font-semibold" style={{ fontFamily: "Montserrat, sans-serif" }}>{stop.city}</div>
                        <div className="text-xs text-muted-foreground">{stop.day}</div>
                      </div>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${typeColors[stop.type]}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                        {typeLabels[stop.type]}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
