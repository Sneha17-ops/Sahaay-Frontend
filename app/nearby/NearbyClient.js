"use client";

import { useState, useEffect } from "react";
import AppLayout from "@/components/AppLayout";
import NearbyMap from "@/components/NearbyMap";
import { motion, AnimatePresence } from "framer-motion";

const CATEGORIES = [
  { id: "hospital", name: "Hospitals", icon: "🏥", color: "blue" },
  { id: "police", name: "Police Stations", icon: "🚓", color: "blue" },
  { id: "fire_station", name: "Fire Stations", icon: "🚒", color: "blue" },
];

export default function NearbyClient() {
  const [userLocation, setUserLocation] = useState(null);
  const [places, setPlaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");

  useEffect(() => {
    // Get user location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const loc = { lat: pos.coords.latitude, lng: pos.coords.longitude };
          setUserLocation(loc);
          
          // Mock places around user
          const mockPlaces = [
            { id: 1, name: "City General Hospital", type: "hospital", lat: loc.lat + 0.005, lng: loc.lng + 0.002, distance: 0.8 },
            { id: 2, name: "St. Mary Medical Center", type: "hospital", lat: loc.lat - 0.008, lng: loc.lng - 0.005, distance: 1.2 },
            { id: 3, name: "Downtown Police Dept", type: "police", lat: loc.lat + 0.003, lng: loc.lng - 0.007, distance: 0.9 },
            { id: 4, name: "Central Fire Station", type: "fire_station", lat: loc.lat - 0.002, lng: loc.lng + 0.006, distance: 0.6 },
            { id: 5, name: "Westside Emergency Clinic", type: "hospital", lat: loc.lat + 0.012, lng: loc.lng + 0.008, distance: 2.1 },
          ];
          setPlaces(mockPlaces);
          setLoading(false);
        },
        (err) => {
          console.error(err);
          // Fallback to Delhi coordinates
          const loc = { lat: 28.6139, lng: 77.2090 };
          setUserLocation(loc);
          setLoading(false);
        }
      );
    }
  }, []);

  const filteredPlaces = activeCategory === "all" 
    ? places 
    : places.filter(p => p.type === activeCategory);

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-80px)]">
        {/* HEADER */}
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
              Nearby Services
            </h1>
            <p className="text-gray-400">Find emergency facilities in your immediate vicinity</p>
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setActiveCategory("all")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all border ${
                activeCategory === "all" 
                  ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                  : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
              }`}
            >
              All
            </button>
            {CATEGORIES.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all border flex items-center gap-2 ${
                  activeCategory === cat.id 
                    ? "bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]" 
                    : "bg-white/5 border-white/10 text-gray-400 hover:bg-white/10"
                }`}
              >
                <span>{cat.icon}</span>
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 flex gap-6 min-h-0">
          {/* MAP */}
          <div className="flex-1 glass-card rounded-2xl p-2 relative overflow-hidden">
            {loading ? (
              <div className="w-full h-full flex flex-col items-center justify-center bg-white/5 animate-pulse rounded-xl">
                <div className="w-10 h-10 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4" />
                <p className="text-gray-400">Locating services...</p>
              </div>
            ) : (
              <div className="w-full h-full rounded-xl overflow-hidden relative">
                <NearbyMap location={userLocation} places={filteredPlaces} />
                <div className="absolute top-4 left-4 z-[1000] glass-panel px-3 py-1 rounded-full text-xs font-medium">
                  Live View • {filteredPlaces.length} Services Found
                </div>
              </div>
            )}
          </div>

          {/* LIST */}
          <div className="w-80 flex flex-col gap-6 shrink-0 h-full">
            <div className="glass-card rounded-2xl p-5 flex-1 overflow-hidden flex flex-col">
              <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
                📋 Facilities List
              </h2>
              <div className="flex-1 overflow-y-auto pr-2 space-y-3 no-scrollbar">
                {loading ? (
                  [1,2,3].map(i => (
                    <div key={i} className="h-20 bg-white/5 rounded-xl animate-pulse" />
                  ))
                ) : filteredPlaces.length === 0 ? (
                  <div className="text-center text-gray-500 py-10">No facilities found in this category.</div>
                ) : (
                  filteredPlaces.map((p) => (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      key={p.id}
                      className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all group cursor-pointer"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xl">{CATEGORIES.find(c => c.id === p.type)?.icon || '📍'}</span>
                        <span className="text-xs font-mono text-blue-400 bg-blue-400/10 px-2 py-0.5 rounded-full">
                          {p.distance} km
                        </span>
                      </div>
                      <h3 className="font-medium text-white group-hover:text-blue-400 transition-colors">{p.name}</h3>
                      <p className="text-xs text-gray-500 capitalize">{p.type.replace('_', ' ')}</p>
                      
                      <button className="w-full mt-3 py-2 bg-white/5 hover:bg-blue-600/20 border border-white/10 hover:border-blue-500/50 rounded-lg text-xs font-medium transition-all">
                        Navigate Now
                      </button>
                    </motion.div>
                  ))
                )}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-5 bg-gradient-to-br from-blue-600/10 to-cyan-600/10 border-blue-500/20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center text-xl">
                  🛡️
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Emergency Guard</h3>
                  <p className="text-[10px] text-gray-400">AI-powered nearest route selection</p>
                </div>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed">
                Our AI constantly monitors traffic and availability to ensure you find the fastest help when every second counts.
              </p>
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
