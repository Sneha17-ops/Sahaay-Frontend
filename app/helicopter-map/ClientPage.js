"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useState } from "react";
import { createSocket } from "@/lib/socket";
import { motion } from "framer-motion";
import L from "leaflet";
import AppLayout from "@/components/AppLayout";
import { apiGet } from "@/lib/api";

// Fix marker issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png",
});

const center = [28.6139, 77.2090];

export default function HelicopterMapClient() {
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUnits = async () => {
      try {
        const data = await apiGet("/api/units");
        setUnits(data?.filter(u => u.type === 'helicopter') || []);
      } catch (error) {
        console.error("Failed to fetch units", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUnits();

    const socket = createSocket();

    socket.on("units", (data) => {
      setUnits(data?.filter(u => u.type === 'helicopter') || []);
    });

    return () => socket.disconnect();
  }, []);

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-80px)]">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-yellow-200">
              Air Rescue Network
            </h1>
            <p className="text-gray-400">Live positioning of active rescue helicopters</p>
          </div>
          <div className="glass-panel px-4 py-2 rounded-full text-sm font-medium flex items-center gap-2 border-yellow-500/30">
            <span className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></span>
            {units.length} Units Active
          </div>
        </div>

        <div className="flex-1 flex gap-6 min-h-0">
          {/* MAP */}
          <div className="flex-1 glass-card rounded-2xl p-2 relative overflow-hidden">
            <div className="w-full h-full rounded-xl overflow-hidden relative">
              <MapContainer center={center} zoom={12} className="h-full w-full z-0">
                <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
                {units.map((u) => (
                  <Marker key={u.id} position={[u.lat, u.lng]}>
                    <Popup className="glass-popup">
                      <div className="text-[#020617] font-semibold">Helicopter #{u.id?.substring(0, 6)}</div>
                      <div className="text-xs text-gray-600">Status: {u.status}</div>
                    </Popup>
                  </Marker>
                ))}
              </MapContainer>
            </div>
          </div>

          {/* SIDEBAR LIST */}
          <div className="w-80 glass-card rounded-2xl flex flex-col overflow-hidden shrink-0">
            <div className="p-5 border-b border-white/10 bg-white/5">
              <h2 className="font-semibold text-lg flex items-center gap-2">
                🚁 Unit Directory
              </h2>
            </div>
            
            <div className="flex-1 overflow-y-auto p-3 space-y-3 no-scrollbar">
              {loading ? (
                <div className="text-center text-gray-500 py-10">Locating units...</div>
              ) : units.length === 0 ? (
                <div className="text-center text-gray-500 py-10">No active helicopters</div>
              ) : (
                units.map((u) => (
                  <motion.div
                    key={u.id}
                    whileHover={{ scale: 1.02 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-yellow-500/30 transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-2">
                      <p className="font-semibold text-sm group-hover:text-yellow-400 transition-colors">
                        Unit #{u.id?.substring(0, 6)}
                      </p>
                      <span className={`w-2 h-2 rounded-full ${u.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></span>
                    </div>
                    <div className="text-xs text-gray-400 bg-[#020617]/50 rounded p-2 mb-2 font-mono">
                      LAT: {u.lat?.toFixed(4)}<br/>
                      LNG: {u.lng?.toFixed(4)}
                    </div>
                    <div className="text-xs text-yellow-300">
                      Status: <span className="uppercase">{u.status}</span>
                    </div>
                  </motion.div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}