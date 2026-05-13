"use client";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

// 🔊 Alert sound
const alertAudio =
  typeof Audio !== "undefined"
    ? new Audio("https://www.soundjay.com/button/beep-07.wav")
    : null;

// 🚑 Ambulance (Glow)
const ambulanceIcon = new L.DivIcon({
  html: `<div class="glow amb">🚑</div>`,
  className: "",
});

// 🚒 Fire (Glow)
const fireIcon = new L.DivIcon({
  html: `<div class="glow fire">🚒</div>`,
  className: "",
});

// 🚁 Helicopter (Rotate + Glow)
const heliIcon = new L.DivIcon({
  html: `<div class="glow heli">🚁</div>`,
  className: "",
});

// 🚨 Incident (Blink + Glow)
const incidentIcon = new L.DivIcon({
  html: `<div class="glow incident">🚨</div>`,
  className: "",
});

// ✨ Animations + Glow CSS
if (typeof window !== "undefined") {
  const style = document.createElement("style");
  style.innerHTML = `
    .glow {
      font-size: 24px;
      text-shadow: 0 0 10px rgba(255,255,255,0.6),
                   0 0 20px rgba(255,255,255,0.4);
    }

    .amb { animation: pulse 1.2s infinite; }
    .fire { animation: pulseFire 1s infinite; color: red; }
    .heli { animation: spin 2s linear infinite; color: cyan; }
    .incident { animation: blink 1s infinite; color: yellow; }

    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.3); }
      100% { transform: scale(1); }
    }

    @keyframes pulseFire {
      0% { transform: scale(1); opacity:1; }
      50% { transform: scale(1.5); opacity:0.6; }
      100% { transform: scale(1); opacity:1; }
    }

    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }

    @keyframes blink {
      0%,100% { opacity:1; }
      50% { opacity:0.2; }
    }
  `;
  document.head.appendChild(style);
}

export default function IconTest() {
  const center = [28.6139, 77.2090];

  const [showLegend, setShowLegend] = useState(true);

  // 🚨 Play sound on load (simulate incident)
  useEffect(() => {
    if (alertAudio) {
      alertAudio.play().catch(() => {});
    }
  }, []);

  return (
    <div className="relative h-screen w-full">

      {/* 🔷 HEADER */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1000]
      bg-white/10 backdrop-blur-xl border border-white/20 px-6 py-2 rounded-full text-white">
        🎯 Icon Test (Advanced)
      </div>

      {/* 🗺️ MAP */}
      <MapContainer center={center} zoom={13} className="h-full w-full">
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />

        <Marker position={[28.6139, 77.2090]} icon={ambulanceIcon} />
        <Marker position={[28.6150, 77.2100]} icon={fireIcon} />
        <Marker position={[28.6160, 77.2120]} icon={heliIcon} />
        <Marker position={[28.6180, 77.2140]} icon={incidentIcon} />
      </MapContainer>

      {/* 🎯 LEGEND TOGGLE BUTTON */}
      <button
        onClick={() => setShowLegend(!showLegend)}
        className="absolute top-20 right-6 z-[1000]
        bg-white/10 backdrop-blur-xl border border-white/20 
        px-4 py-2 rounded text-white"
      >
        {showLegend ? "Hide Legend" : "Show Legend"}
      </button>

      {/* 🧊 LEGEND PANEL */}
      {showLegend && (
        <motion.div
          initial={{ x: -100 }}
          animate={{ x: 0 }}
          className="absolute top-20 left-6 w-[300px]
          bg-white/10 backdrop-blur-xl border border-white/20 
          rounded-xl p-5 text-white"
        >
          <h2 className="text-lg font-semibold mb-3">🧪 Legend</h2>

          <ul className="space-y-2 text-sm">
            <li>🚑 Ambulance (Pulse + Glow)</li>
            <li>🚒 Fire Truck (Strong Pulse + Red Glow)</li>
            <li>🚁 Helicopter (Rotate + Cyan Glow)</li>
            <li>🚨 Incident (Blink + Alert)</li>
          </ul>
        </motion.div>
      )}

    </div>
  );
}