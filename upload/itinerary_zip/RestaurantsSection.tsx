/* RestaurantsSection - dining options in and around both parks */
import { useState } from "react";
import { Utensils, MapPin, Star, Clock } from "lucide-react";

const restaurants = [
  {
    name: "Canyon Lodge Eatery",
    location: "Canyon Village, Yellowstone",
    type: "Cafeteria / Casual",
    price: "$$",
    rating: 4.0,
    hours: "6:30 AM – 10:00 PM",
    description: "The most convenient dining option near Canyon Campground. Offers a variety of hot meals including burgers, pasta, and daily specials. Cafeteria-style service makes it fast for families.",
    bestFor: "Dinner after a long day of hiking",
    mustTry: "Bison burger, huckleberry pie",
    park: "Yellowstone",
    category: "In-Park",
  },
  {
    name: "Old Faithful Inn Dining Room",
    location: "Old Faithful, Yellowstone",
    type: "Full-Service Restaurant",
    price: "$$$",
    rating: 4.2,
    hours: "7:00 AM – 10:00 PM",
    description: "Dine inside the iconic Old Faithful Inn — a National Historic Landmark. The dining room features a massive stone fireplace and rustic timber architecture. The menu focuses on regional American cuisine with Wyoming beef and local ingredients. Reservations strongly recommended.",
    bestFor: "A special family dinner experience",
    mustTry: "Prime rib, huckleberry cheesecake",
    park: "Yellowstone",
    category: "In-Park",
  },
  {
    name: "Roosevelt Lodge Dining Room",
    location: "Tower-Roosevelt, Yellowstone",
    type: "Casual / Western",
    price: "$$",
    rating: 4.1,
    hours: "7:00 AM – 9:00 PM",
    description: "A rustic, cowboy-style dining experience at the oldest lodge in Yellowstone. Known for its Old West Cookout (a horseback or wagon ride followed by a cookout dinner). The regular menu features hearty American fare in a charming log cabin setting.",
    bestFor: "Lunch during Lamar Valley wildlife tour",
    mustTry: "Cowboy cookout, Roosevelt beans",
    park: "Yellowstone",
    category: "In-Park",
  },
  {
    name: "Slippery Otter Pub",
    location: "West Yellowstone, MT",
    type: "Pub / Casual",
    price: "$$",
    rating: 4.3,
    hours: "11:00 AM – 10:00 PM",
    description: "A popular local pub in West Yellowstone with a great selection of Montana craft beers and hearty pub food. Excellent burgers, fish and chips, and a lively atmosphere. A great stop on arrival or departure.",
    bestFor: "Dinner on arrival night (Day 2)",
    mustTry: "Montana craft burger, local IPA",
    park: "Gateway",
    category: "Gateway Town",
  },
  {
    name: "Snake River Grill",
    location: "Jackson, WY",
    type: "Upscale American",
    price: "$$$$",
    rating: 4.6,
    hours: "5:30 PM – 10:00 PM",
    description: "One of Jackson's finest restaurants, set in a historic building with a warm, intimate atmosphere. The menu features locally sourced ingredients, Wyoming beef, and an excellent wine list. Highly recommended by locals and visitors alike. Reservations essential.",
    bestFor: "Special dinner in Jackson",
    mustTry: "Snake River Farms wagyu, elk tenderloin",
    park: "Grand Teton",
    category: "Jackson",
  },
  {
    name: "Mangy Moose Restaurant & Saloon",
    location: "Teton Village, WY",
    type: "Casual / Family",
    price: "$$",
    rating: 4.1,
    hours: "11:30 AM – 10:00 PM",
    description: "A beloved Teton Village institution with a lively, family-friendly atmosphere. The walls are decorated with vintage ski memorabilia and taxidermy. Great burgers, ribs, and a full bar. The large dining room easily accommodates families. Very popular — expect a wait in peak season.",
    bestFor: "Family dinner after hiking",
    mustTry: "Moose burger, BBQ ribs, huckleberry margarita",
    park: "Grand Teton",
    category: "Teton Village",
  },
  {
    name: "Signal Mountain Lodge — Peaks Restaurant",
    location: "Inside Grand Teton NP",
    type: "Full-Service / Scenic",
    price: "$$$",
    rating: 4.2,
    hours: "7:00 AM – 10:00 PM",
    description: "Located inside the park on the shores of Jackson Lake, Peaks Restaurant offers stunning views of the Teton Range. The menu features regional American cuisine with an emphasis on local ingredients. The deck is perfect for sunset dining.",
    bestFor: "Sunset dinner with Teton views",
    mustTry: "Jackson Lake trout, Teton sunset cocktail",
    park: "Grand Teton",
    category: "In-Park",
  },
  {
    name: "Dornan's Chuckwagon",
    location: "Moose, WY (inside Grand Teton NP)",
    type: "Casual / Outdoor",
    price: "$$",
    rating: 4.0,
    hours: "7:00 AM – 9:00 PM (seasonal)",
    description: "A casual, outdoor dining experience at the Dornan's complex in Moose. The Chuckwagon serves breakfast and dinner buffets in a rustic outdoor setting with excellent Teton views. The adjacent wine shop and pizza & pasta company offer additional options.",
    bestFor: "Casual breakfast before hiking",
    mustTry: "Breakfast buffet, Dutch oven cobbler",
    park: "Grand Teton",
    category: "In-Park",
  },
];

const priceColors: Record<string, string> = {
  "$$": "text-green-700",
  "$$$": "text-amber-700",
  "$$$$": "text-orange-700",
};

const categoryColors: Record<string, string> = {
  "In-Park": "bg-primary/10 text-primary border-primary/20",
  "Gateway Town": "bg-amber-50 text-amber-800 border-amber-200",
  "Jackson": "bg-purple-50 text-purple-800 border-purple-200",
  "Teton Village": "bg-teal-50 text-teal-800 border-teal-200",
};

export default function RestaurantsSection() {
  const [filter, setFilter] = useState<string>("All");
  const categories = ["All", "In-Park", "Gateway Town", "Jackson", "Teton Village"];
  const filtered = filter === "All" ? restaurants : restaurants.filter((r) => r.category === filter);

  return (
    <section id="restaurants" className="py-20 bg-secondary/30">
      <div className="container">
        <div className="mb-10">
          <p className="section-label mb-2">Where to Eat</p>
          <h2 className="text-3xl md:text-4xl font-black text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
            Dining Guide
          </h2>
          <p className="text-muted-foreground mt-2 max-w-2xl text-sm">
            From casual cafeteria meals inside the parks to upscale dining in Jackson, here are the best options for your family across the entire trip.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-bold transition-all border ${
                filter === cat
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-foreground/70 border-border hover:border-primary/50"
              }`}
              style={{ fontFamily: "Montserrat, sans-serif" }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-5">
          {filtered.map((r, i) => (
            <div key={i} className="bg-card rounded-xl border border-border shadow-sm p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-2 mb-3">
                <div>
                  <h3 className="font-black text-base text-foreground" style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {r.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-1 flex-wrap">
                    <span className={`text-xs px-2 py-0.5 rounded-full border font-semibold ${categoryColors[r.category] || "bg-gray-100 text-gray-700 border-gray-200"}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                      {r.category}
                    </span>
                    <span className="text-xs text-muted-foreground">{r.type}</span>
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className={`text-sm font-black ${priceColors[r.price] || "text-foreground"}`} style={{ fontFamily: "Montserrat, sans-serif" }}>
                    {r.price}
                  </div>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
                    <span className="text-xs font-bold text-foreground">{r.rating}</span>
                  </div>
                </div>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed mb-3">{r.description}</p>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex items-start gap-1.5">
                  <MapPin className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{r.location}</span>
                </div>
                <div className="flex items-start gap-1.5">
                  <Clock className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{r.hours}</span>
                </div>
                <div className="flex items-start gap-1.5 col-span-2">
                  <Utensils className="w-3 h-3 text-amber-500 mt-0.5 flex-shrink-0" />
                  <span className="text-foreground/70"><span className="font-semibold">Must try:</span> {r.mustTry}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
