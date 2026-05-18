/* ChargingSection - EV charging stations along the route */
import { Zap, MapPin, ExternalLink, Clock, Battery } from "lucide-react";

const chargingStops = [
  {
    id: 1,
    name: "Electrify America — Bellevue / Issaquah",
    location: "Bellevue or Issaquah, WA",
    network: "Electrify America",
    chargerType: "DC Fast Charge (CCS)",
    maxPower: "150–350 kW",
    numStalls: "8–10 stalls",
    chargeTime: "~25 min (10–80%)",
    cost: "~$0.48/kWh",
    amenities: "Shopping mall, restaurants, restrooms",
    day: "Day 1",
    mapUrl: "https://maps.google.com/?q=Electrify+America+Bellevue+WA",
    notes: "Multiple EA stations in the Seattle metro area. Bellevue Square or Issaquah are convenient off I-90.",
    color: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-800",
  },
  {
    id: 2,
    name: "ChargePoint / EA — Ellensburg",
    location: "Ellensburg, WA (I-90, Exit 106)",
    network: "ChargePoint / Electrify America",
    chargerType: "DC Fast Charge (CCS)",
    maxPower: "62–150 kW",
    numStalls: "4–6 stalls",
    chargeTime: "~35 min (10–80%)",
    cost: "~$0.45/kWh",
    amenities: "Gas stations, fast food, Walmart nearby",
    day: "Day 1",
    mapUrl: "https://maps.google.com/?q=EV+charging+Ellensburg+WA",
    notes: "Important mid-Cascades stop. Ensure you have enough range to reach Spokane from here.",
    color: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-800",
  },
  {
    id: 3,
    name: "Electrify America — Spokane (Walmart)",
    location: "4750 N Division St, Spokane, WA",
    network: "Electrify America",
    chargerType: "DC Fast Charge (CCS)",
    maxPower: "150–350 kW",
    numStalls: "8 stalls",
    chargeTime: "~24 min (10–80%)",
    cost: "~$0.48/kWh",
    amenities: "Walmart Supercenter, restaurants, hotel nearby",
    day: "Day 2 (morning)",
    mapUrl: "https://maps.google.com/?q=Electrify+America+Spokane+WA+Division",
    notes: "Charge to 100% here before the long drive to Missoula. This is a full 350kW station — perfect for the Ioniq 9.",
    color: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-800",
  },
  {
    id: 4,
    name: "Electrify America — Missoula (Walmart)",
    location: "3015 Mullan Rd, Missoula, MT",
    network: "Electrify America",
    chargerType: "DC Fast Charge (CCS)",
    maxPower: "150–350 kW",
    numStalls: "8 stalls",
    chargeTime: "~24 min (10–80%)",
    cost: "~$0.48/kWh",
    amenities: "Walmart Supercenter, restaurants, Target nearby",
    day: "Day 2 (midday)",
    mapUrl: "https://maps.google.com/?q=Electrify+America+Missoula+MT",
    notes: "Critical stop on the Montana leg. Charge here before heading to Bozeman.",
    color: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-800",
  },
  {
    id: 5,
    name: "ChargePoint / EVgo — Bozeman",
    location: "Bozeman, MT (multiple locations)",
    network: "ChargePoint / EVgo",
    chargerType: "DC Fast Charge (CCS)",
    maxPower: "50–150 kW",
    numStalls: "4–8 stalls",
    chargeTime: "~35–45 min (10–80%)",
    cost: "~$0.45/kWh",
    amenities: "Downtown shops, restaurants, coffee",
    day: "Day 2 (afternoon)",
    mapUrl: "https://maps.google.com/?q=EV+fast+charging+Bozeman+MT",
    notes: "Top up here before heading to Gardiner. The Paradise Valley drive is scenic and has no charging options.",
    color: "bg-amber-50 border-amber-200",
    badge: "bg-amber-100 text-amber-800",
  },
  {
    id: 6,
    name: "Rivian Waypoints — Gardiner, MT",
    location: "Gardiner, MT (North Entrance to Yellowstone)",
    network: "Rivian Waypoints (Open to All EVs)",
    chargerType: "DC Fast Charge (CCS)",
    maxPower: "Up to 300 kW",
    numStalls: "4 stalls",
    chargeTime: "~25 min (10–80%)",
    cost: "~$0.35/kWh",
    amenities: "Town restaurants, grocery, gas stations",
    day: "Day 2 (evening)",
    mapUrl: "https://maps.google.com/?q=Rivian+Waypoints+Gardiner+MT",
    notes: "Excellent fast charger at your overnight stop! Rivian Waypoints are now open to all EVs including the Ioniq 9. Charge while having dinner at The Wonderland Restaurant.",
    color: "bg-teal-50 border-teal-200",
    badge: "bg-teal-100 text-teal-800",
  },
  {
    id: 7,
    name: "Electrify America / ChargePoint — Jackson, WY",
    location: "Jackson, WY (multiple locations)",
    network: "Electrify America / ChargePoint",
    chargerType: "DC Fast Charge (CCS)",
    maxPower: "150–350 kW",
    numStalls: "6–10 stalls",
    chargeTime: "~24 min (10–80%)",
    cost: "~$0.48/kWh",
    amenities: "Downtown Jackson, restaurants, shops",
    day: "Days 5–6 (Grand Teton)",
    mapUrl: "https://maps.google.com/?q=EV+fast+charging+Jackson+WY",
    notes: "Charge overnight or during dinner in Jackson. Several options available in town.",
    color: "bg-purple-50 border-purple-200",
    badge: "bg-purple-100 text-purple-800",
  },
];

const importantNotes = [
  "There are NO DC fast chargers inside Yellowstone National Park. Always charge fully before entering.",
  "The Ioniq 9 uses the NACS (North American Charging Standard) port. Bring a CCS adapter as a backup for older stations.",
  "Plan to charge to 80% (not 100%) for most stops — charging slows significantly above 80% on the 800V system.",
  "In August, charging stations can be busy. Use the PlugShare app to check real-time availability.",
  "The Ioniq 9 has a vehicle-to-load (V2L) feature — you can power camping equipment directly from the car.",
];

export default function ChargingSection() {
  return (
    <section id="charging" className="py-20 bg-background">
      <div className="container">
        <div className="mb-10">
          <p className="section-label mb-2">EV Infrastructure</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Charging Stations
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
            All DC fast charging stops along the route, optimized for the Ioniq 9's 800V architecture and ~300-mile real-world range.
          </p>
        </div>

        {/* Important notes */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 mb-8">
          <h3 className="font-black text-sm text-amber-800 mb-3 flex items-center gap-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
            <Zap className="w-4 h-4" /> Important EV Notes for This Trip
          </h3>
          <ul className="space-y-2">
            {importantNotes.map((note, i) => (
              <li key={i} className="text-sm text-amber-700 flex items-start gap-2">
                <span className="w-5 h-5 rounded-full bg-amber-200 text-amber-800 text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5" style={{ fontFamily: "Montserrat, sans-serif" }}>{i + 1}</span>
                {note}
              </li>
            ))}
          </ul>
        </div>

        {/* Charging stops grid */}
        <div className="grid md:grid-cols-2 gap-4">
          {chargingStops.map((stop) => (
            <div key={stop.id} className={`rounded-xl border p-5 ${stop.color}`}>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                    <Zap className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${stop.badge}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {stop.day}
                  </span>
                </div>
                <a
                  href={stop.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline flex items-center gap-1 font-semibold"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Map <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <h3 className="font-black text-sm text-foreground mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
                {stop.name}
              </h3>
              <p className="text-xs text-muted-foreground flex items-center gap-1 mb-3">
                <MapPin className="w-3 h-3" /> {stop.location}
              </p>

              <div className="grid grid-cols-3 gap-2 mb-3">
                <div className="text-center bg-white/60 rounded-lg p-2">
                  <div className="text-xs font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>{stop.maxPower}</div>
                  <div className="text-xs text-muted-foreground">Max Power</div>
                </div>
                <div className="text-center bg-white/60 rounded-lg p-2">
                  <div className="text-xs font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>{stop.chargeTime}</div>
                  <div className="text-xs text-muted-foreground">Charge Time</div>
                </div>
                <div className="text-center bg-white/60 rounded-lg p-2">
                  <div className="text-xs font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>{stop.cost}</div>
                  <div className="text-xs text-muted-foreground">Cost/kWh</div>
                </div>
              </div>

              <p className="text-xs text-foreground/70 leading-relaxed">{stop.notes}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
