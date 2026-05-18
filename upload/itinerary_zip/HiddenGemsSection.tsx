/* HiddenGemsSection - lesser-known spots with map links */
import { Gem, MapPin, ExternalLink } from "lucide-react";

const gems = [
  {
    name: "Black Sand Basin",
    park: "Yellowstone",
    location: "Northwest of Old Faithful, Upper Geyser Basin",
    coordinates: "44.4650° N, 110.8430° W",
    mapUrl: "https://maps.google.com/?q=Black+Sand+Basin+Yellowstone",
    description: "A compact, colorful hydrothermal basin just a short drive from Old Faithful, yet far less crowded. Features the brilliantly hued Rainbow Pool, the active Cliff Geyser, and the stunning Sunset Lake. The vivid colors are best in morning light.",
    why: "Most visitors head straight to Old Faithful and miss this gem entirely. You can often have the boardwalk nearly to yourself.",
    bestTime: "Early morning",
    category: "Thermal Feature",
    color: "bg-teal-50 border-teal-200",
    badge: "bg-teal-100 text-teal-800",
  },
  {
    name: "Lamar Valley",
    park: "Yellowstone",
    location: "Northeast Yellowstone, along Lamar Valley Road",
    coordinates: "44.8956° N, 110.2000° W",
    mapUrl: "https://maps.google.com/?q=Lamar+Valley+Yellowstone",
    description: "Dubbed the 'Serengeti of America,' Lamar Valley is the premier wildlife watching destination in the park. Its remote northeast location means significantly less traffic than Hayden Valley. This is the best place in the world to observe wolves in the wild, with bison herds, grizzly bears, elk, and pronghorn also common.",
    why: "Wolf sightings are far more common here than anywhere else in the park. The valley's open landscape makes spotting wildlife much easier.",
    bestTime: "Dawn and dusk",
    category: "Wildlife",
    color: "bg-amber-50 border-amber-200",
    badge: "bg-amber-100 text-amber-800",
  },
  {
    name: "Moose Falls",
    park: "Yellowstone",
    location: "Near South Entrance, off US-89/191",
    coordinates: "44.1350° N, 110.6650° W",
    mapUrl: "https://maps.google.com/?q=Moose+Falls+Yellowstone",
    description: "A beautiful, secluded waterfall on Crawfish Creek, located just inside the South Entrance of Yellowstone. Most visitors drive right past it on their way between the parks. A short 0.3-mile walk leads to the falls, which cascade over a series of volcanic rock ledges.",
    why: "Virtually no crowds. A perfect, quiet stop when transitioning between Yellowstone and Grand Teton.",
    bestTime: "Any time",
    category: "Waterfall",
    color: "bg-blue-50 border-blue-200",
    badge: "bg-blue-100 text-blue-800",
  },
  {
    name: "Schwabacher Landing",
    park: "Grand Teton",
    location: "Off Teton Park Road, south of Moose Junction",
    coordinates: "43.6350° N, 110.7200° W",
    mapUrl: "https://maps.google.com/?q=Schwabacher+Landing+Grand+Teton",
    description: "Arguably the most photogenic spot in Grand Teton National Park. A series of beaver ponds along the Snake River create perfectly still water that reflects the entire Teton Range in stunning detail. Moose are frequently spotted here, especially at dawn. The sunrise here is one of the most spectacular in the American West.",
    why: "Less visited than Oxbow Bend but arguably more beautiful for reflections. Moose sightings are very common.",
    bestTime: "Sunrise (6–8 AM)",
    category: "Scenic Overlook",
    color: "bg-indigo-50 border-indigo-200",
    badge: "bg-indigo-100 text-indigo-800",
  },
  {
    name: "Blacktail Ponds Overlook",
    park: "Grand Teton",
    location: "US Highway 191/89, north of Moose",
    coordinates: "43.7200° N, 110.7000° W",
    mapUrl: "https://maps.google.com/?q=Blacktail+Ponds+Overlook+Grand+Teton",
    description: "A lesser-visited roadside pullout that offers a sweeping view of the Snake River wetlands with the Teton Range as a dramatic backdrop. The ponds attract a variety of waterfowl and wading birds. In the early morning, mist often rises from the water, creating an ethereal atmosphere.",
    why: "Rarely crowded even in peak season. The combination of wetlands, river, and mountains in one frame is exceptional.",
    bestTime: "Early morning",
    category: "Wildlife & Scenery",
    color: "bg-green-50 border-green-200",
    badge: "bg-green-100 text-green-800",
  },
  {
    name: "Sheepeater Cliffs",
    park: "Yellowstone",
    location: "Gardner's Hole area, north of Norris",
    coordinates: "44.7800° N, 110.7200° W",
    mapUrl: "https://maps.google.com/?q=Sheepeater+Cliffs+Yellowstone",
    description: "A stunning geological formation of columnar basalt along the Gardner River, named after the Sheepeater Indians who once lived in Yellowstone. The hexagonal basalt columns rise dramatically above the river. A short hidden trail from the picnic area leads to a small, beautiful waterfall.",
    why: "Very few visitors stop here despite being right on the road. The hidden waterfall trail is known only to locals.",
    bestTime: "Any time",
    category: "Geological Feature",
    color: "bg-stone-50 border-stone-200",
    badge: "bg-stone-100 text-stone-800",
  },
];

export default function HiddenGemsSection() {
  return (
    <section id="hidden-gems" className="py-20 bg-foreground text-background">
      <div className="container">
        <div className="mb-12">
          <p className="text-background/50 text-xs font-bold tracking-widest uppercase mb-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Off the Beaten Path
          </p>
          <h2 className="text-3xl md:text-4xl font-black text-background" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Hidden Gems
          </h2>
          <p className="text-background/60 mt-2 max-w-2xl text-sm">
            These lesser-known spots are recommended by park rangers, long-time visitors, and travel bloggers who know the parks intimately. They offer exceptional experiences with a fraction of the crowds.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {gems.map((gem, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Gem className="w-5 h-5 text-amber-400 flex-shrink-0" />
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-wide" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {gem.park}
                  </span>
                </div>
                <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-background/70 font-semibold" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  {gem.category}
                </span>
              </div>

              <h3 className="text-lg font-black text-background mb-2" style={{ fontFamily: "Montserrat, sans-serif" }}>
                {gem.name}
              </h3>

              <p className="text-background/70 text-sm leading-relaxed mb-4">
                {gem.description}
              </p>

              <div className="bg-white/5 rounded-lg p-3 mb-4">
                <p className="text-xs font-bold text-amber-400 mb-1" style={{ fontFamily: "Montserrat, sans-serif" }}>Why it's special:</p>
                <p className="text-xs text-background/60">{gem.why}</p>
              </div>

              <div className="flex items-center justify-between text-xs text-background/50">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {gem.location.split(",")[0]}
                </span>
                <a
                  href={gem.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 text-amber-400 hover:text-amber-300 transition-colors font-semibold"
                  style={{ fontFamily: "Montserrat, sans-serif" }}
                >
                  Map <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div className="mt-2 text-xs text-background/40">
                Best time: <span className="text-background/60 font-semibold">{gem.bestTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
