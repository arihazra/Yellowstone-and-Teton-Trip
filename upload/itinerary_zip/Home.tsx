/* ===================================================================
   DESIGN SYSTEM: Topographic / Cartographic Minimalism
   Page: Home - Main trip itinerary page
   =================================================================== */

import { useState } from "react";
import HeroSection from "@/components/HeroSection";
import TripOverview from "@/components/TripOverview";
import ItinerarySection from "@/components/ItinerarySection";
import HikesSection from "@/components/HikesSection";
import HiddenGemsSection from "@/components/HiddenGemsSection";
import RestaurantsSection from "@/components/RestaurantsSection";
import ChargingSection from "@/components/ChargingSection";
import ExpensesSection from "@/components/ExpensesSection";
import PackingSection from "@/components/PackingSection";
import NavBar from "@/components/NavBar";

export default function Home() {
  const [activeDay, setActiveDay] = useState(1);

  return (
    <div className="min-h-screen bg-background">
      <NavBar />
      <HeroSection />
      <TripOverview />
      <ItinerarySection activeDay={activeDay} setActiveDay={setActiveDay} />
      <HikesSection />
      <HiddenGemsSection />
      <RestaurantsSection />
      <ChargingSection />
      <ExpensesSection />
      <PackingSection />
      <footer className="bg-foreground text-background py-10 mt-16">
        <div className="container text-center">
          <p className="font-montserrat text-sm opacity-70">
            Yellowstone & Grand Teton Road Trip 2026 · Family of 4 · Ioniq 9 Calligraphy Edition
          </p>
          <p className="text-xs opacity-40 mt-2">
            Itinerary researched and compiled by Manus AI · July 31 – August 8, 2026
          </p>
        </div>
      </footer>
    </div>
  );
}
