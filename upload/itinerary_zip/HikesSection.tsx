/* HikesSection - Top 5 hikes in Yellowstone and Grand Teton */
import { useState } from "react";
import { Mountain, Clock, MapPin, Star } from "lucide-react";

const TETON_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663668405108/GDTBCRZBG9jPcDRLxBLBCu/hero_grand_teton-j5qocdPK3bHJdtrvuVUkbW.webp";

const hikes = [
  {
    rank: 1,
    name: "Grand Prismatic Spring Overlook",
    park: "Yellowstone",
    distance: "1.2 mi RT",
    elevation: "100 ft",
    difficulty: "Easy",
    time: "45 min",
    bestTime: "Morning",
    description: "The most iconic view in Yellowstone. Accessed via the Fairy Falls trailhead, this short hike rewards you with a breathtaking bird's-eye view of the Grand Prismatic Spring's vivid rainbow colors — deep blue center fading to teal, green, yellow, orange, and rust red. Best photographed in the morning when steam rises dramatically.",
    tips: "Park at the Fairy Falls trailhead (not the Midway Geyser Basin lot) for the overlook trail. The overlook is about 0.5 miles from the trailhead.",
    trailhead: "Fairy Falls Trailhead, Midway Geyser Basin area",
    color: "from-teal-500 to-blue-600",
  },
  {
    rank: 2,
    name: "Observation Point Trail",
    park: "Yellowstone",
    distance: "1.5 mi RT",
    elevation: "160 ft",
    difficulty: "Moderate",
    time: "1 hr",
    bestTime: "Any time",
    description: "Escape the crowds at Old Faithful by hiking up to Observation Point for an elevated, panoramic view of the geyser erupting against the backdrop of the Upper Geyser Basin. The view from above is far more dramatic than standing in the crowd below, and you can time your hike to arrive just before an eruption.",
    tips: "Check the predicted eruption time at the Old Faithful Visitor Center before starting the hike. The trail starts from the Old Faithful boardwalk.",
    trailhead: "Old Faithful Boardwalk, Upper Geyser Basin",
    color: "from-amber-500 to-orange-600",
  },
  {
    rank: 3,
    name: "Brink of the Lower Falls",
    park: "Yellowstone",
    distance: "0.7 mi RT",
    elevation: "-600 ft (steep descent)",
    difficulty: "Moderate (steep)",
    time: "45 min",
    bestTime: "Morning",
    description: "A short but steep descent into the Grand Canyon of the Yellowstone brings you to the very brink of the 308-foot Lower Falls — one of the most powerful and visceral experiences in the entire park. The roar of the water and the mist on your face are unforgettable. The canyon walls glow yellow and orange in the morning light.",
    tips: "The trail is paved but very steep. Take it slow on the way down and pace yourself on the way back up. Morning light illuminates the canyon walls beautifully.",
    trailhead: "Brink of the Lower Falls Trailhead, Canyon Village",
    color: "from-yellow-500 to-amber-600",
  },
  {
    rank: 4,
    name: "Hidden Falls & Inspiration Point",
    park: "Grand Teton",
    distance: "2.0 mi RT",
    elevation: "420 ft",
    difficulty: "Moderate",
    time: "2–3 hrs",
    bestTime: "Morning",
    description: "Take the Jenny Lake boat shuttle across the lake and hike to two of Grand Teton's most beloved destinations. Hidden Falls is a gorgeous 200-foot cascade tucked into a rocky alcove. Continue up the switchbacks to Inspiration Point for sweeping views of Jenny Lake, the valley, and the entire Teton Range. For a longer adventure, continue into Cascade Canyon.",
    tips: "The boat shuttle runs from 7 AM to 7 PM in summer ($20/person round trip). Arrive early to avoid long lines. The trail can be extended into Cascade Canyon for a full-day adventure.",
    trailhead: "Jenny Lake Boat Dock (west shore)",
    color: "from-blue-500 to-teal-600",
  },
  {
    rank: 5,
    name: "Taggart Lake Trail",
    park: "Grand Teton",
    distance: "3.8 mi loop",
    elevation: "400 ft",
    difficulty: "Easy–Moderate",
    time: "2–2.5 hrs",
    bestTime: "Morning or late afternoon",
    description: "One of the most rewarding and accessible hikes in Grand Teton, the Taggart Lake loop offers unobstructed, jaw-dropping views of the Teton Range reflected in the crystal-clear alpine waters of Taggart Lake. The trail passes through meadows and forest, with the mountains dominating the skyline throughout. Perfect for families with children.",
    tips: "The trailhead has a large parking lot but fills up by 9 AM in summer. Arrive early or take the park shuttle. The lake is stunning in the morning light.",
    trailhead: "Taggart Lake Trailhead, Teton Park Road",
    color: "from-green-500 to-emerald-600",
  },
];

const difficultyColors: Record<string, string> = {
  "Easy": "bg-green-100 text-green-800 border-green-200",
  "Moderate": "bg-amber-100 text-amber-800 border-amber-200",
  "Moderate (steep)": "bg-orange-100 text-orange-800 border-orange-200",
  "Easy–Moderate": "bg-teal-100 text-teal-800 border-teal-200",
};

export default function HikesSection() {
  const [expanded, setExpanded] = useState<number | null>(null);

  return (
    <section id="hikes" className="py-20 bg-background">
      <div className="container">
        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Left: section header + image */}
          <div className="lg:col-span-1">
            <p className="section-label mb-2">Best Trails</p>
            <h2 className="text-3xl md:text-4xl font-black text-foreground mb-4" style={{ fontFamily: "Montserrat, sans-serif" }}>
              Top 5 Hikes
            </h2>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6">
              Carefully selected for a family of four, these hikes offer the best combination of scenery, accessibility, and memorable experiences across both parks.
            </p>
            <div className="rounded-xl overflow-hidden border border-border shadow-md">
              <img src={TETON_IMG} alt="Grand Teton mountains" className="w-full h-48 object-cover" />
              <div className="p-4 bg-card">
                <div className="flex gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-black text-primary" style={{ fontFamily: "Montserrat, sans-serif" }}>3</div>
                    <div className="text-xs text-muted-foreground">Yellowstone</div>
                  </div>
                  <div className="w-px bg-border" />
                  <div className="text-center">
                    <div className="text-2xl font-black text-primary" style={{ fontFamily: "Montserrat, sans-serif" }}>2</div>
                    <div className="text-xs text-muted-foreground">Grand Teton</div>
                  </div>
                  <div className="w-px bg-border" />
                  <div className="text-center">
                    <div className="text-2xl font-black text-primary" style={{ fontFamily: "Montserrat, sans-serif" }}>Easy–Mod</div>
                    <div className="text-xs text-muted-foreground">Difficulty</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: hike cards */}
          <div className="lg:col-span-2 space-y-4">
            {hikes.map((hike) => (
              <div
                key={hike.rank}
                className="bg-card rounded-xl border border-border shadow-sm overflow-hidden"
              >
                <button
                  className="w-full text-left p-5 hover:bg-secondary/30 transition-colors"
                  onClick={() => setExpanded(expanded === hike.rank ? null : hike.rank)}
                >
                  <div className="flex items-start gap-4">
                    {/* Rank badge */}
                    <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${hike.color} flex items-center justify-center flex-shrink-0`}>
                      <span className="text-white font-black text-sm" style={{ fontFamily: "Montserrat, sans-serif" }}>#{hike.rank}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 flex-wrap">
                        <div>
                          <h3 className="font-black text-base text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
                            {hike.name}
                          </h3>
                          <div className="flex items-center gap-2 mt-1 flex-wrap">
                            <span className="text-xs text-muted-foreground font-semibold">{hike.park}</span>
                            <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${difficultyColors[hike.difficulty] || "bg-gray-100 text-gray-700 border-gray-200"}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                              {hike.difficulty}
                            </span>
                          </div>
                        </div>
                        <div className="flex gap-3 text-xs text-muted-foreground flex-shrink-0">
                          <span className="flex items-center gap-1"><Mountain className="w-3 h-3" />{hike.distance}</span>
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{hike.time}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </button>

                {expanded === hike.rank && (
                  <div className="px-5 pb-5 border-t border-border pt-4">
                    <p className="text-sm text-foreground/80 leading-relaxed mb-4">{hike.description}</p>
                    <div className="grid sm:grid-cols-2 gap-3">
                      <div className="bg-secondary/50 rounded-lg p-3">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>Pro Tips</p>
                        <p className="text-xs text-foreground/70 leading-relaxed">{hike.tips}</p>
                      </div>
                      <div className="bg-secondary/50 rounded-lg p-3">
                        <p className="text-xs font-bold text-muted-foreground uppercase tracking-wide mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>Trailhead</p>
                        <p className="text-xs text-foreground/70 flex items-start gap-1">
                          <MapPin className="w-3 h-3 mt-0.5 flex-shrink-0 text-primary" />
                          {hike.trailhead}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-500" />
                          Best time: {hike.bestTime}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


