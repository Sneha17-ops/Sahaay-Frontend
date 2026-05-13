"use client";

import { MapContainer, TileLayer, Marker, Polyline, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { createSocket } from "@/lib/socket";
import { motion } from "framer-motion";
import L from "leaflet";
import AppLayout from "@/components/AppLayout";
import { apiGet } from "@/lib/api";

// Custom blinking ambulance icon
const ambulanceIcon = new L.DivIcon({
  html: `<div class="pulse drop-shadow-[0_0_10px_rgba(59,130,246,0.8)]">🚑</div>`,
  className: "",
  iconSize: [30, 30],
});

if (typeof window !== "undefined") {
  const style = document.createElement("style");
  style.innerHTML = `
    .pulse {
      animation: pulse 1.2s infinite;
      font-size: 22px;
    }
    @keyframes pulse {
      0% { transform: scale(1); opacity: 1; }
      50% { transform: scale(1.3); opacity: 0.6; }
      100% { transform: scale(1); opacity: 1; }
    }
  `;
  document.head.appendChild(style);
}

function ClickHandler({ setIncident, findNearest }) {
  useMapEvents({
    click(e) {
      const point = { lat: e.latlng.lat, lng: e.latlng.lng };
      setIncident(point);
      findNearest(point);
    },
  });
  return null;
}

export default function AmbulanceTrackingClient() {
  const [vehicles, setVehicles] = useState([]);
  const [selected, setSelected] = useState(null);
  const [incident, setIncident] = useState(null);
  const [route, setRoute] = useState([]);
  const [eta, setEta] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const data = await apiGet("/api/units");
        const amb = data?.filter(u => u.type === 'ambulance') || [];
        setVehicles(amb);
        if (amb.length) setSelected(amb[0]);
      } catch (error) {
        console.error("Failed to fetch units", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUnits();

    const socket = createSocket();
    socket.on("units", (data) => {
      const amb = data?.filter(u => u.type === 'ambulance') || [];
      setVehicles(amb);
      if (!selected && amb.length) setSelected(amb[0]);
    });

    return () => socket.disconnect();
  }, [selected]);

  const findNearest = (incidentPoint) => {
    if (!vehicles.length) return;
    let best = null;
    let score = Infinity;

    vehicles.forEach((v) => {
      const distance = Math.hypot(v.lat - incidentPoint.lat, v.lng - incidentPoint.lng);
      const traffic = Math.random() * 0.5 + 1;
      const finalScore = distance * traffic;

      if (finalScore < score) {
        score = finalScore;
        best = v;
      }
    });

    setSelected(best);
  };

  useEffect(() => {
    if (!selected || !incident) return;

    const fetchRoute = async () => {
      try {
        const res = await fetch(
          `https://router.project-osrm.org/route/v1/driving/${selected.lng},${selected.lat};${incident.lng},${incident.lat}?overview=full&geometries=geojson`
        );
        const data = await res.json();
        if (data.routes && data.routes[0]) {
          const coords = data.routes[0].geometry.coordinates.map((c) => [c[1], c[0]]);
          setRoute(coords);

          const duration = data.routes[0].duration / 60;
          const distance = data.routes[0].distance / 1000;
          setEta(`${duration.toFixed(1)} min • ${distance.toFixed(1)} km`);
        }
      } catch (e) {
        console.error("Routing error", e);
      }
    };

    fetchRoute();
  }, [selected, incident]);

  useEffect(() => {
    if (!route.length || !selected) return;
    let i = 0;
    const interval = setInterval(() => {
      if (i >= route.length - 1) return clearInterval(interval);
      setSelected((prev) => ({
        ...prev,
        lat: route[i][0],
        lng: route[i][1],
      }));
      i++;
    }, 200); 

    return () => clearInterval(interval);
  }, [route]);

  const centerLat = incident?.lat || selected?.lat || 28.6139;
  const centerLng = incident?.lng || selected?.lng || 77.2090;

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-80px)]">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-blue-200">
              Smart Ambulance Dispatch
            </h1>
            <p className="text-gray-400">Click anywhere on the map to dispatch the nearest unit via AI routing</p>
          </div>
          <div className="glass-panel px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 border-blue-500/30">
            <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
            {vehicles.length} Units Available
          </div>
        </div>

        <div className="flex-1 flex gap-6 min-h-0">
          <div className="flex-1 glass-card rounded-2xl p-2 relative overflow-hidden">
            <div className="w-full h-full rounded-xl overflow-hidden relative">
              <MapContainer center={[centerLat, centerLng]} zoom={13} className="h-full w-full z-0">
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                <ClickHandler setIncident={setIncident} findNearest={findNearest} />

                {vehicles.map((v) => (
                  <Marker key={v.id} position={[v.lat, v.lng]} icon={ambulanceIcon} />
                ))}

                {incident && (
                  <Marker
                    position={[incident.lat, incident.lng]}
                    icon={new L.DivIcon({ html: `<div style="color:#ef4444;font-size:24px;text-shadow:0 0 10px rgba(239,68,68,0.8);">📍</div>`, className: "" })}
                  />
                )}

                {route.length > 0 && (
                  <Polyline positions={route} color="#3b82f6" weight={4} dashArray="10, 10" className="animate-pulse" />
                )}
              </MapContainer>
            </div>
          </div>

          <div className="w-80 flex flex-col gap-6 shrink-0">
            <div className="glass-card rounded-2xl p-5 flex-1 overflow-hidden flex flex-col">
              <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
                🚑 Standby Units
              </h2>
              <div className="flex-1 overflow-y-auto pr-2 space-y-2 no-scrollbar">
                {loading ? <div className="text-gray-500 text-sm">Loading units...</div> : null}
                {vehicles.map((v) => (
                  <div
                    key={v.id}
                    onClick={() => setSelected(v)}
                    className={`p-3 rounded-xl cursor-pointer transition-all border ${
                      selected?.id === v.id
                        ? "bg-blue-600/20 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-medium">Unit #{v.id?.substring(0,6)}</span>
                      {selected?.id === v.id && <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-2xl p-5"
            >
              <h2 className="font-semibold text-lg flex items-center gap-2 mb-4">
                📡 Dispatch Status
              </h2>
              {selected ? (
                <div>
                  <div className="text-sm text-gray-400 mb-1">Selected Unit</div>
                  <div className="text-xl font-bold text-white mb-4">Ambulance #{selected.id?.substring(0,6)}</div>
                  
                  {eta ? (
                    <div className="p-3 bg-blue-900/20 border border-blue-500/30 rounded-xl mb-4">
                      <div className="text-xs text-blue-300 mb-1">Estimated Time of Arrival</div>
                      <div className="text-lg font-bold text-blue-400">{eta}</div>
                    </div>
                  ) : incident ? (
                    <div className="text-sm text-yellow-400 mb-4 animate-pulse">Calculating route...</div>
                  ) : null}

                  {!incident ? (
                    <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-xs text-gray-400">
                      Click anywhere on the map to mark an incident location and simulate AI dispatch.
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 text-green-400 text-sm">
                      <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                      Unit responding to incident
                    </div>
                  )}
                </div>
              ) : (
                <div className="text-sm text-gray-400">Select a unit or click on the map to begin.</div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}