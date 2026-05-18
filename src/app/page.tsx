'use client';

import dynamic from 'next/dynamic';
import NavBar from '@/components/trip/NavBar';
import HeroSection from '@/components/trip/HeroSection';
import RouteOverviewStrip from '@/components/trip/RouteOverviewStrip';
import ItineraryTimeline from '@/components/trip/ItineraryTimeline';
import CostcoSection from '@/components/trip/CostcoSection';
import ChargingSection from '@/components/trip/ChargingSection';
import TripStats from '@/components/trip/TripStats';

// Dynamic import Leaflet map — no SSR
const TripMap = dynamic(() => import('@/components/trip/TripMap'), {
  ssr: false,
  loading: () => (
    <div className="bg-stone-100 flex items-center justify-center" style={{ height: '500px' }}>
      <div className="text-center">
        <div className="w-8 h-8 border-2 border-emerald-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
        <p className="text-stone-500 text-sm">Loading interactive map...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <NavBar />
      <HeroSection />
      <RouteOverviewStrip />
      <TripMap />
      <ItineraryTimeline />
      <ChargingSection />
      <CostcoSection />
      <TripStats />
    </div>
  );
}
