/* PackingSection - comprehensive packing list with categories */
import { useState } from "react";
import { CheckSquare, Square, ShoppingCart } from "lucide-react";

interface PackingItem {
  name: string;
  priority: "essential" | "recommended" | "optional";
  note?: string;
}

interface PackingCategory {
  category: string;
  icon: string;
  items: PackingItem[];
}

const packingList: PackingCategory[] = [
  {
    category: "Safety & Bear Country",
    icon: "🐻",
    items: [
      { name: "Bear spray (2 canisters)", priority: "essential", note: "One for each adult. Must be easily accessible on a hip holster, NOT in a backpack." },
      { name: "Bear canister or bear bag", priority: "essential", note: "Required for backcountry. Canyon Campground has bear boxes." },
      { name: "First aid kit (comprehensive)", priority: "essential", note: "Include blister treatment, antiseptic, bandages, pain relievers, and any prescription medications." },
      { name: "Emergency whistle", priority: "essential" },
      { name: "Headlamp + extra batteries", priority: "essential", note: "One per person. Critical for early morning wildlife viewing and camp navigation." },
      { name: "Emergency blanket (mylar)", priority: "recommended" },
      { name: "Multi-tool or knife", priority: "recommended" },
    ],
  },
  {
    category: "Camping Gear",
    icon: "⛺",
    items: [
      { name: "4-person tent with rainfly", priority: "essential", note: "Ensure it can handle wind and rain. August can bring afternoon thunderstorms." },
      { name: "Sleeping bags (rated to 30°F)", priority: "essential", note: "Canyon Village elevation is 7,900 ft. Nights can be near freezing even in August." },
      { name: "Sleeping pads (insulated)", priority: "essential" },
      { name: "Camp stove + fuel canisters", priority: "essential", note: "Bring extra fuel. Cooking at camp saves significant money." },
      { name: "Cooking pot, pan, utensils", priority: "essential" },
      { name: "Cooler (hard-sided)", priority: "essential", note: "Must be stored in the car or bear box at all times in Yellowstone." },
      { name: "Camp chairs (4x)", priority: "recommended" },
      { name: "Tarp or shade canopy", priority: "recommended" },
      { name: "Lantern (battery or solar)", priority: "recommended" },
      { name: "Firewood (buy locally)", priority: "optional", note: "Do not transport firewood across state lines. Buy at the campground or nearby." },
    ],
  },
  {
    category: "Clothing & Footwear",
    icon: "👟",
    items: [
      { name: "Sturdy hiking boots (broken in!)", priority: "essential", note: "Do NOT bring new boots. Break them in before the trip to avoid blisters." },
      { name: "Moisture-wicking base layers", priority: "essential" },
      { name: "Insulating mid-layer (fleece)", priority: "essential", note: "Essential for cold mornings in Lamar Valley and at elevation." },
      { name: "Waterproof/windproof shell jacket", priority: "essential", note: "Afternoon thunderstorms are common in August." },
      { name: "Hiking pants (quick-dry)", priority: "essential" },
      { name: "Warm hat and gloves", priority: "essential", note: "For early morning wildlife viewing in Lamar Valley." },
      { name: "Sun hat with brim", priority: "essential" },
      { name: "Comfortable camp shoes/sandals", priority: "recommended" },
      { name: "Swimsuit", priority: "optional", note: "For the Firehole Swimming Area in Yellowstone (if open)." },
    ],
  },
  {
    category: "Hiking & Outdoor",
    icon: "🥾",
    items: [
      { name: "Daypack (20–30L)", priority: "essential", note: "One per adult. For carrying water, snacks, layers, and bear spray on hikes." },
      { name: "Reusable water bottles (2L per person)", priority: "essential", note: "Hydration is critical at altitude. Bring a water filter as backup." },
      { name: "High-SPF sunscreen", priority: "essential", note: "UV radiation is intense at 7,000–8,000 ft elevation." },
      { name: "Insect repellent (DEET)", priority: "essential" },
      { name: "Binoculars (8x42 or 10x42)", priority: "essential", note: "Absolutely essential for wildlife viewing in Lamar Valley. You will regret not having them." },
      { name: "Trekking poles", priority: "recommended", note: "Very helpful on steep trails like Brink of the Lower Falls." },
      { name: "Gaiters", priority: "optional" },
      { name: "Waterproof stuff sacks", priority: "recommended" },
    ],
  },
  {
    category: "Technology & Navigation",
    icon: "📱",
    items: [
      { name: "Offline maps (download before trip)", priority: "essential", note: "Cell service is very limited inside both parks. Download offline maps in Google Maps or Maps.me." },
      { name: "Portable power bank (20,000+ mAh)", priority: "essential" },
      { name: "Car charger / USB-C cables", priority: "essential" },
      { name: "NACS to CCS adapter", priority: "essential", note: "For the Ioniq 9 at older CCS-only charging stations." },
      { name: "Camera with extra batteries/cards", priority: "recommended" },
      { name: "Satellite communicator (e.g., Garmin inReach)", priority: "recommended", note: "For emergencies in areas without cell service." },
      { name: "National Park app (NPS)", priority: "recommended", note: "Download the Yellowstone and Grand Teton apps for offline maps and information." },
    ],
  },
  {
    category: "Food & Supplies",
    icon: "🍎",
    items: [
      { name: "Camp breakfast supplies (oatmeal, eggs, coffee)", priority: "essential" },
      { name: "Lunch supplies (sandwiches, wraps, trail mix)", priority: "essential" },
      { name: "Snacks (nuts, energy bars, dried fruit)", priority: "essential", note: "Pack enough for all hikes. Calorie-dense snacks are best." },
      { name: "Reusable food containers", priority: "recommended" },
      { name: "Biodegradable soap and sponge", priority: "essential" },
      { name: "Paper towels and trash bags", priority: "essential" },
      { name: "Cutting board and knife", priority: "recommended" },
      { name: "Collapsible water filter (e.g., Sawyer Squeeze)", priority: "recommended", note: "For filtering water from streams on longer hikes." },
    ],
  },
  {
    category: "Documents & Admin",
    icon: "📋",
    items: [
      { name: "Passports (for US-Canada border)", priority: "essential" },
      { name: "America the Beautiful Annual Pass (or $35 park passes)", priority: "essential" },
      { name: "Canyon Campground reservation confirmation", priority: "essential" },
      { name: "Hotel reservation confirmations", priority: "essential" },
      { name: "Travel insurance documents", priority: "recommended" },
      { name: "Emergency contact list (printed)", priority: "recommended" },
      { name: "Vehicle registration and insurance", priority: "essential" },
    ],
  },
];

const priorityConfig = {
  essential: { label: "Essential", color: "text-red-700 bg-red-50 border-red-200" },
  recommended: { label: "Recommended", color: "text-amber-700 bg-amber-50 border-amber-200" },
  optional: { label: "Optional", color: "text-slate-600 bg-slate-50 border-slate-200" },
};

export default function PackingSection() {
  const [checkedItems, setCheckedItems] = useState<Set<string>>(new Set());
  const [activeCategory, setActiveCategory] = useState<string>("Safety & Bear Country");

  const toggleItem = (key: string) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const totalItems = packingList.reduce((sum, cat) => sum + cat.items.length, 0);
  const checkedCount = checkedItems.size;
  const progress = Math.round((checkedCount / totalItems) * 100);

  const activeData = packingList.find((c) => c.category === activeCategory);

  return (
    <section id="packing" className="py-20 bg-background">
      <div className="container">
        <div className="mb-10">
          <p className="section-label mb-2">Pre-Trip Preparation</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Packing List
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
            A comprehensive checklist for your family road trip. Click items to mark them as packed.
          </p>
        </div>

        {/* Progress bar */}
        <div className="bg-card rounded-xl border border-border shadow-sm p-5 mb-8">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <ShoppingCart className="w-5 h-5 text-primary" />
              <span className="font-black text-sm" style={{ fontFamily: "Montserrat, sans-serif" }}>Packing Progress</span>
            </div>
            <span className="font-black text-primary" style={{ fontFamily: "Montserrat, sans-serif" }}>{checkedCount}/{totalItems} items</span>
          </div>
          <div className="w-full bg-secondary rounded-full h-3">
            <div
              className="bg-primary h-3 rounded-full transition-all duration-500"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-xs text-muted-foreground mt-2">{progress}% packed</p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Category sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-1">
              {packingList.map((cat) => {
                const catChecked = cat.items.filter((item) => checkedItems.has(`${cat.category}-${item.name}`)).length;
                return (
                  <button
                    key={cat.category}
                    onClick={() => setActiveCategory(cat.category)}
                    className={`w-full text-left px-4 py-3 rounded-lg transition-all border ${
                      activeCategory === cat.category
                        ? "bg-primary text-primary-foreground border-primary"
                        : "bg-card text-foreground/70 border-border hover:border-primary/50"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-base">{cat.icon}</span>
                        <span className="text-xs font-bold" style={{ fontFamily: "Montserrat, sans-serif" }}>{cat.category}</span>
                      </div>
                      <span className={`text-xs font-bold ${activeCategory === cat.category ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                        {catChecked}/{cat.items.length}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Items list */}
          <div className="lg:col-span-3">
            {activeData && (
              <div className="bg-card rounded-xl border border-border shadow-sm p-6">
                <h3 className="font-black text-lg mb-5 flex items-center gap-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  <span className="text-2xl">{activeData.icon}</span>
                  {activeData.category}
                </h3>
                <div className="space-y-3">
                  {activeData.items.map((item) => {
                    const key = `${activeData.category}-${item.name}`;
                    const isChecked = checkedItems.has(key);
                    const pConfig = priorityConfig[item.priority];
                    return (
                      <div
                        key={key}
                        className={`flex items-start gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                          isChecked ? "bg-primary/5 border-primary/20 opacity-60" : "bg-background border-border hover:border-primary/30"
                        }`}
                        onClick={() => toggleItem(key)}
                      >
                        <div className="mt-0.5 flex-shrink-0">
                          {isChecked ? (
                            <CheckSquare className="w-5 h-5 text-primary" />
                          ) : (
                            <Square className="w-5 h-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2 flex-wrap">
                            <span className={`text-sm font-semibold ${isChecked ? "line-through text-muted-foreground" : "text-foreground"}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                              {item.name}
                            </span>
                            <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold flex-shrink-0 ${pConfig.color}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                              {pConfig.label}
                            </span>
                          </div>
                          {item.note && (
                            <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{item.note}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
