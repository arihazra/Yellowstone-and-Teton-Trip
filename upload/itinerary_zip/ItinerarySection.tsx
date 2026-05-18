/* ItinerarySection - interactive day-by-day itinerary with hour-by-hour schedule */
import { useState } from "react";
import { Clock, MapPin, Zap, Utensils, Tent, Camera, TreePine, Mountain } from "lucide-react";

interface Activity {
  time: string;
  title: string;
  description: string;
  type: "drive" | "charge" | "food" | "attraction" | "hike" | "camp" | "rest";
  duration?: string;
}

interface DayData {
  day: number;
  date: string;
  title: string;
  subtitle: string;
  theme: string;
  activities: Activity[];
}

const typeConfig = {
  drive: { icon: MapPin, color: "bg-blue-50 text-blue-700 border-blue-200", dot: "bg-blue-500" },
  charge: { icon: Zap, color: "bg-amber-50 text-amber-700 border-amber-200", dot: "bg-amber-500" },
  food: { icon: Utensils, color: "bg-orange-50 text-orange-700 border-orange-200", dot: "bg-orange-500" },
  attraction: { icon: Camera, color: "bg-teal-50 text-teal-700 border-teal-200", dot: "bg-teal-500" },
  hike: { icon: Mountain, color: "bg-green-50 text-green-700 border-green-200", dot: "bg-green-600" },
  camp: { icon: Tent, color: "bg-emerald-50 text-emerald-700 border-emerald-200", dot: "bg-emerald-600" },
  rest: { icon: Clock, color: "bg-slate-50 text-slate-600 border-slate-200", dot: "bg-slate-400" },
};

const days: DayData[] = [
  {
    day: 1, date: "Friday, July 31", title: "Vancouver → Spokane", subtitle: "Departure Day",
    theme: "The adventure begins — crossing the border and heading east across Washington State.",
    activities: [
      { time: "3:00 PM", title: "Depart Vancouver, BC", description: "Head south across the border on I-5. Ensure the Ioniq 9 is fully charged before departure.", type: "drive" },
      { time: "6:00 PM", title: "Seattle / Bellevue Charge Stop", description: "Stop at Electrify America (Bellevue or Issaquah) for a 30-40 min fast charge. Grab dinner at a nearby restaurant.", type: "charge", duration: "1 hr" },
      { time: "7:00 PM", title: "Drive to Ellensburg / Yakima", description: "Head east on I-90 over Snoqualmie Pass. Scenic mountain driving.", type: "drive" },
      { time: "10:00 PM", title: "Ellensburg Charge & Rest", description: "Top up at ChargePoint or Electrify America in Ellensburg. Brief rest stop.", type: "charge", duration: "1 hr" },
      { time: "11:00 PM", title: "Drive to Spokane", description: "Final leg of the day — flat, easy driving through eastern Washington.", type: "drive" },
      { time: "2:00 AM", title: "Arrive Spokane — Hotel Check-In", description: "Check into a hotel in Spokane. Recommended: DoubleTree or Marriott downtown.", type: "rest" },
    ],
  },
  {
    day: 2, date: "Saturday, August 1", title: "Spokane → Gardiner, MT", subtitle: "The Long Drive to Yellowstone's North Gate",
    theme: "A full driving day through Montana's stunning landscapes, ending at the historic gateway town of Gardiner at the North Entrance to Yellowstone.",
    activities: [
      { time: "8:00 AM", title: "Breakfast & Full Charge in Spokane", description: "Charge to 100% at Electrify America (Walmart, 4750 N Division St). Breakfast at a local café.", type: "charge", duration: "1 hr" },
      { time: "9:00 AM", title: "Drive to Missoula, MT", description: "Head east on I-90 through the Idaho panhandle and into Montana. Beautiful river valleys and forested mountains.", type: "drive" },
      { time: "12:00 PM", title: "Missoula Charge & Lunch", description: "Electrify America at Walmart (3015 Mullan Rd). Lunch at The Catalyst Café or Iron Horse Brew Pub nearby.", type: "charge", duration: "1 hr" },
      { time: "1:00 PM", title: "Drive to Bozeman, MT", description: "Continue east on I-90. Pass through Deer Lodge and the Anaconda-Pintler Wilderness area.", type: "drive" },
      { time: "4:00 PM", title: "Bozeman Charge & Stretch", description: "Top up at ChargePoint or EVgo in Bozeman. Walk around the charming downtown if time allows.", type: "charge", duration: "1 hr" },
      { time: "5:00 PM", title: "Drive to Gardiner, MT", description: "Head south on US-89 through Paradise Valley toward the North Entrance of Yellowstone. Scenic mountain drive along the Yellowstone River.", type: "drive" },
      { time: "7:30 PM", title: "Arrive Gardiner — Dinner & Charge", description: "Dinner at The Wonderland Restaurant or Gardiner Hot Springs Resort. Charge at Rivian Waypoints (300 kW DCFC) or local ChargePoint.", type: "food", duration: "1.5 hrs" },
      { time: "9:00 PM", title: "Hotel Check-In in Gardiner", description: "Check into a hotel in Gardiner. Recommended: Absaroka Lodge, Mammoth Hot Springs Hotel (if available), or Gardiner Hot Springs Resort.", type: "rest" },
    ],
  },
  {
    day: 3, date: "Sunday, August 2", title: "Gardiner → Mammoth → Canyon Campground", subtitle: "Mammoth Hot Springs & Park Entry",
    theme: "Enter Yellowstone through the historic North Entrance, explore the otherworldly Mammoth Hot Springs terraces at sunrise, then drive to Canyon Campground for your 3-night stay.",
    activities: [
      { time: "6:30 AM", title: "Early Breakfast in Gardiner", description: "Quick breakfast at your hotel or a local café. Pack a day bag with water, snacks, sunscreen, and bear spray.", type: "food" },
      { time: "7:00 AM", title: "Enter Yellowstone — Drive to Mammoth", description: "Cross the North Entrance gate (just 5 min from Gardiner). Drive to Mammoth Hot Springs (5 min). Arrive before 7:30 AM for the best light and fewest crowds.", type: "drive" },
      { time: "7:30 AM", title: "Mammoth Hot Springs — Golden Hour Exploration", description: "Explore the stunning white travertine terraces of Mammoth Hot Springs. The early morning light is magical — the terraces glow golden and pink. Walk the Upper and Lower Terrace Loops (2–3 miles total, easy). This is one of Yellowstone's most otherworldly features.", type: "attraction", duration: "1.5 hrs" },
      { time: "9:00 AM", title: "Mammoth Visitor Center & Fort", description: "Visit the historic Fort Yellowstone buildings and Visitor Center. Learn about the park's history. Restrooms available.", type: "attraction" },
      { time: "10:00 AM", title: "Drive to Canyon Village", description: "Drive south from Mammoth to Canyon Village (45 min). Scenic drive through the park interior.", type: "drive" },
      { time: "11:00 AM", title: "Canyon Campground — Check-In & Set Up", description: "Arrive at Canyon Campground and check in. Set up your tent. Store all food in bear boxes. Canyon Campground: $30/night. Facilities include flush toilets and running water.", type: "camp" },
      { time: "12:30 PM", title: "Lunch at Camp or Canyon Lodge", description: "Settle in and have lunch. Rest and relax after the early morning.", type: "food" },
      { time: "2:00 PM", title: "Afternoon Rest & Preparation", description: "Relax at camp, organize gear, and prepare for the next few days. Optional: short walk around the campground to acclimate to the 7,900 ft elevation.", type: "rest" },
      { time: "6:00 PM", title: "Dinner — Canyon Lodge Eatery", description: "Dinner at Canyon Lodge Eatery or cook at camp. Canyon Lodge offers a good variety of hot meals.", type: "food" },
      { time: "8:00 PM", title: "Evening at Camp", description: "Relax at the campsite. Look for wildlife near the campground at dusk. Bison are common in the area. Early night to prepare for tomorrow's Lamar Valley wildlife viewing.", type: "camp" },
    ],
  },
  {
    day: 4, date: "Monday, August 3", title: "Yellowstone — Lamar Valley Wildlife & Grand Canyon", subtitle: "Dawn Wildlife Viewing & Canyon Views",
    theme: "Witness Yellowstone's incredible wildlife in Lamar Valley at dawn, then explore the Grand Canyon of the Yellowstone's dramatic views.",
    activities: [
      { time: "5:30 AM", title: "Early Departure for Lamar Valley", description: "Wildlife is most active at dawn. Drive northeast from Canyon Village to Lamar Valley (~45 min). Bring binoculars and warm layers!", type: "drive" },
      { time: "6:30 AM", title: "Lamar Valley Wildlife Viewing (Hidden Gem)", description: "The 'Serengeti of America' — scan the valley for bison herds, wolves, grizzly bears, pronghorn, and elk. This is the best wolf-watching spot in the world. Less crowded than Hayden Valley. Wolves are most active at dawn.", type: "attraction", duration: "2.5 hrs" },
      { time: "9:00 AM", title: "Trout Lake Trail (Hidden Gem)", description: "Short but steep 1.2-mile hike to a beautiful alpine lake. Excellent for spotting river otters and spawning trout in August. Trailhead near Pebble Creek.", type: "hike", duration: "1.5 hrs" },
      { time: "11:00 AM", title: "Picnic Breakfast/Lunch in Lamar Valley", description: "Pack a picnic and enjoy breakfast or early lunch with views of the valley. Keep food stored safely to avoid attracting wildlife.", type: "food" },
      { time: "12:30 PM", title: "Sheepeater Cliffs (Hidden Gem)", description: "Drive west and stop at the Sheepeater Cliffs picnic area. Follow the short trail to discover a hidden waterfall. The columnar basalt formations are stunning.", type: "attraction" },
      { time: "2:30 PM", title: "Grand Canyon of the Yellowstone — Brink of the Lower Falls", description: "Hike the Brink of the Lower Falls Trail (0.7 mi RT, steep). Stand at the very edge of the 308-foot waterfall — one of the most powerful experiences in the park.", type: "hike", duration: "1 hr" },
      { time: "4:00 PM", title: "Artist Point", description: "Walk to Artist Point for the classic panoramic view of the Grand Canyon of the Yellowstone. Excellent light in the late afternoon.", type: "attraction" },
      { time: "6:00 PM", title: "Dinner — Canyon Lodge Falls Cafe", description: "Casual dining at Canyon Village. The Falls Cafe offers good food at reasonable prices.", type: "food" },
      { time: "8:00 PM", title: "Return to Camp", description: "Relax at Canyon Campground. The campground has flush toilets and running water.", type: "camp" },
    ],
  },
  {
    day: 5, date: "Tuesday, August 4", title: "Yellowstone South → Grand Teton", subtitle: "Transition Day",
    theme: "Pack up camp, explore the southern Yellowstone features, and arrive at the majestic Grand Teton National Park.",
    activities: [
      { time: "8:00 AM", title: "Pack Up Camp & Breakfast", description: "Break down the campsite. Store all food properly. Have breakfast before departing Canyon Campground.", type: "camp" },
      { time: "9:30 AM", title: "West Thumb Geyser Basin", description: "Drive south to West Thumb Geyser Basin — a unique collection of hot springs and geysers right on the shore of Yellowstone Lake. The Abyss Pool is the deepest hydrothermal pool in the park.", type: "attraction", duration: "1 hr" },
      { time: "11:00 AM", title: "Moose Falls (Hidden Gem)", description: "Just before the South Entrance, stop at Moose Falls — a beautiful, quiet waterfall that most visitors drive right past. Short 0.3-mile walk from the parking area.", type: "attraction" },
      { time: "12:30 PM", title: "Enter Grand Teton NP — Picnic at Colter Bay", description: "Cross into Grand Teton National Park. Enjoy a picnic lunch at Colter Bay on the shores of Jackson Lake with views of the Tetons.", type: "food" },
      { time: "2:00 PM", title: "Jackson Lake Overlook & Signal Mountain", description: "Drive to Signal Mountain Summit Road for panoramic views of Jackson Lake and the entire Teton Range. One of the best vantage points in the park.", type: "attraction" },
      { time: "4:00 PM", title: "Check In — Gros Ventre Campground or Jackson Hotel", description: "Check into Gros Ventre Campground ($26/night) or a hotel in Jackson. Recommended: Anvil Hotel or Rusty Parrot Lodge in Jackson.", type: "rest" },
      { time: "5:30 PM", title: "Sunset at Oxbow Bend", description: "Drive to Oxbow Bend for the iconic sunset view — the Snake River curves in front of the Tetons with Mount Moran reflected in the still water. Excellent wildlife viewing too.", type: "attraction" },
      { time: "7:30 PM", title: "Dinner — Signal Mountain Lodge or Jackson", description: "Dine at the Peaks Restaurant at Signal Mountain Lodge (inside the park) or drive to Jackson for more options.", type: "food" },
    ],
  },
  {
    day: 6, date: "Wednesday, August 5", title: "Grand Teton — Full Day Exploration", subtitle: "Jenny Lake & Iconic Views",
    theme: "The heart of Grand Teton — from sunrise reflections to iconic hikes and the stunning Jenny Lake area.",
    activities: [
      { time: "6:00 AM", title: "Sunrise at Schwabacher Landing (Hidden Gem)", description: "Drive to Schwabacher Landing before sunrise. This is the most photogenic spot in the park — the Snake River perfectly reflects the Teton Range in the still morning water. Moose are frequently spotted here.", type: "attraction" },
      { time: "8:00 AM", title: "Breakfast", description: "Return to camp or hotel for breakfast. Or grab breakfast at Dornan's Chuckwagon in Moose.", type: "food" },
      { time: "9:00 AM", title: "Jenny Lake — Boat Shuttle", description: "Drive to Jenny Lake Visitor Center. Take the boat shuttle across the lake ($20/person round trip) to save 2 miles of hiking.", type: "drive" },
      { time: "9:30 AM", title: "Hidden Falls & Inspiration Point Hike", description: "From the boat dock, hike 0.5 miles to Hidden Falls (a beautiful 200-ft cascade) and continue 0.5 miles to Inspiration Point for sweeping views of Jenny Lake and the valley. For more adventure, continue into Cascade Canyon.", type: "hike", duration: "3 hrs" },
      { time: "1:00 PM", title: "Lunch — Jenny Lake Lodge or Picnic", description: "Picnic near Jenny Lake or dine at the Jenny Lake Lodge Dining Room (upscale, reservations recommended).", type: "food" },
      { time: "2:30 PM", title: "Taggart Lake Trail", description: "Drive to the Taggart Lake trailhead. Hike the 3.8-mile loop for stunning views of the Teton Range reflecting in the pristine alpine lake. Easy to moderate difficulty.", type: "hike", duration: "2.5 hrs" },
      { time: "5:30 PM", title: "String Lake Kayaking (Optional)", description: "Rent a kayak or canoe at String Lake for a relaxing paddle with views of the Tetons. Rentals available at the String Lake trailhead.", type: "attraction" },
      { time: "7:30 PM", title: "Dinner in Teton Village or Jackson", description: "Mangy Moose Restaurant & Saloon in Teton Village (lively, family-friendly). Or Snake River Grill in Jackson (upscale, excellent food).", type: "food" },
    ],
  },
  {
    day: 7, date: "Thursday, August 6", title: "Grand Teton → Missoula", subtitle: "Heading Home — Day 1",
    theme: "Final morning in the Tetons before beginning the long drive back north through Idaho and Montana.",
    activities: [
      { time: "8:00 AM", title: "Breakfast & Pack Up", description: "Final breakfast in the Tetons. Pack up camp or check out of the hotel.", type: "camp" },
      { time: "9:00 AM", title: "Final Teton Views — Mormon Row", description: "Stop at Mormon Row to photograph the historic Moulton Barns with the Teton Range as a backdrop — one of the most photographed spots in the American West.", type: "attraction" },
      { time: "10:00 AM", title: "Depart Jackson — Drive North/West", description: "Head north through the park and then west on US-26 toward Idaho Falls.", type: "drive" },
      { time: "12:00 PM", title: "Idaho Falls — Charge & Lunch", description: "Stop in Idaho Falls for a 45-min fast charge and lunch. Try Jaker's Bar & Grill or Sandpiper Restaurant.", type: "charge", duration: "1 hr" },
      { time: "1:00 PM", title: "Drive to Dillon / Butte Area", description: "Head north on I-15 through eastern Idaho and into Montana.", type: "drive" },
      { time: "4:00 PM", title: "Charge & Rest Stop", description: "Top up at a ChargePoint or Electrify America station in Butte or Dillon.", type: "charge", duration: "1 hr" },
      { time: "5:00 PM", title: "Drive to Missoula", description: "Continue west on I-90 to Missoula.", type: "drive" },
      { time: "8:00 PM", title: "Arrive Missoula — Dinner & Hotel", description: "Check into a hotel. Dinner at the Silk Road Restaurant or Plonk Wine Bar. Missoula has a vibrant food scene.", type: "food" },
    ],
  },
  {
    day: 8, date: "Friday, August 7", title: "Missoula → Seattle Area", subtitle: "Heading Home — Day 2",
    theme: "A long but beautiful drive back through the Pacific Northwest, crossing the Cascades.",
    activities: [
      { time: "8:00 AM", title: "Breakfast & Full Charge in Missoula", description: "Charge to 100% at Electrify America (Walmart, 3015 Mullan Rd). Breakfast at Break Espresso or Catalyst Café.", type: "charge", duration: "1 hr" },
      { time: "9:00 AM", title: "Drive West on I-90", description: "Head west through the Clark Fork River valley — stunning scenery through the Bitterroot Mountains.", type: "drive" },
      { time: "12:00 PM", title: "Coeur d'Alene / Spokane — Charge & Lunch", description: "Stop in Coeur d'Alene (beautiful lakeside town) or Spokane for a charge and lunch.", type: "charge", duration: "1 hr" },
      { time: "1:00 PM", title: "Drive to Central Washington", description: "Continue west on I-90 through the Columbia Basin.", type: "drive" },
      { time: "4:00 PM", title: "Ellensburg / Yakima — Charge & Rest", description: "Top up at Electrify America in Ellensburg. Last charging stop before Seattle.", type: "charge", duration: "1 hr" },
      { time: "5:00 PM", title: "Drive to Seattle / Bellevue", description: "Cross Snoqualmie Pass on I-90 into the Seattle metro area.", type: "drive" },
      { time: "8:00 PM", title: "Arrive Seattle Area — Dinner & Hotel", description: "Check into a hotel near Bellevue or Seattle. Dinner at a local restaurant.", type: "food" },
    ],
  },
  {
    day: 9, date: "Saturday, August 8", title: "Seattle → Vancouver", subtitle: "Welcome Home",
    theme: "The final stretch — a short drive north on I-5 back to Vancouver, BC.",
    activities: [
      { time: "9:00 AM", title: "Breakfast & Final Charge", description: "Leisurely breakfast. Top up the Ioniq 9 for the final leg home.", type: "charge" },
      { time: "10:00 AM", title: "Drive North on I-5", description: "Head north through Everett, Bellingham, and across the US-Canada border.", type: "drive" },
      { time: "12:00 PM", title: "Border Crossing", description: "Cross the US-Canada border at Peace Arch or Pacific Highway. Have your passports ready.", type: "rest" },
      { time: "1:00 PM", title: "Arrive Home in Vancouver, BC!", description: "Welcome back! The Ioniq 9 has carried your family on an unforgettable 2,000+ mile adventure through the American West.", type: "camp" },
    ],
  },
];

interface Props {
  activeDay: number;
  setActiveDay: (day: number) => void;
}

export default function ItinerarySection({ activeDay, setActiveDay }: Props) {
  const currentDay = days.find((d) => d.day === activeDay) || days[0];

  return (
    <section id="itinerary" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mb-10">
          <p className="section-label mb-2">Hour-by-Hour Schedule</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Daily Itinerary
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl">
            Select a day below to view the detailed hour-by-hour schedule, including driving segments, charging stops, attractions, hikes, and dining.
          </p>
        </div>

        {/* Day selector */}
        <div className="flex gap-2 flex-wrap mb-8">
          {days.map((d) => (
            <button
              key={d.day}
              onClick={() => setActiveDay(d.day)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all duration-200 border ${
                activeDay === d.day
                  ? "bg-primary text-primary-foreground border-primary shadow-md scale-105"
                  : "bg-card text-foreground/70 border-border hover:border-primary/50 hover:text-primary"
              }`}
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              Day {d.day}
            </button>
          ))}
        </div>

        {/* Day detail */}
        <div className="bg-card rounded-2xl border border-border shadow-sm overflow-hidden">
          {/* Day header */}
          <div className="bg-primary text-primary-foreground px-6 py-5">
            <div className="flex items-start justify-between flex-wrap gap-2">
              <div>
                <p className="text-primary-foreground/60 text-xs font-bold tracking-widest uppercase" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  Day {currentDay.day} · {currentDay.date}
                </p>
                <h3 className="text-2xl font-black mt-1" style={{ fontFamily: "Montserrat, sans-serif" }}>
                  {currentDay.title}
                </h3>
                <p className="text-primary-foreground/80 text-sm mt-0.5">{currentDay.subtitle}</p>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm mt-3 italic" style={{ fontFamily: "Merriweather, serif" }}>
              {currentDay.theme}
            </p>
          </div>

          {/* Activities timeline */}
          <div className="p-6">
            <div className="relative">
              <div className="absolute left-[88px] top-0 bottom-0 w-0.5 bg-border" />
              <div className="space-y-4">
                {currentDay.activities.map((activity, i) => {
                  const config = typeConfig[activity.type];
                  const Icon = config.icon;
                  return (
                    <div key={i} className="flex gap-4 items-start">
                      {/* Time */}
                      <div className="w-20 flex-shrink-0 text-right">
                        <span className="text-xs font-bold text-muted-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
                          {activity.time}
                        </span>
                      </div>
                      {/* Dot */}
                      <div className={`w-3 h-3 rounded-full mt-1.5 flex-shrink-0 relative z-10 ${config.dot}`} />
                      {/* Content */}
                      <div className="flex-1 pb-2">
                        <div className="flex items-start gap-2 flex-wrap">
                          <h4 className="text-sm font-bold text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
                            {activity.title}
                          </h4>
                          {activity.duration && (
                            <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${config.color}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                              <Icon className="w-3 h-3 inline mr-1" />
                              {activity.duration}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                          {activity.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="mt-6 flex flex-wrap gap-3">
          {Object.entries(typeConfig).map(([type, config]) => {
            const Icon = config.icon;
            return (
              <div key={type} className={`flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-full border font-semibold ${config.color}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                <Icon className="w-3 h-3" />
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
