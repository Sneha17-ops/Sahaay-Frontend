"use client";

import { useEffect, useMemo, useState } from "react";
import { createSocket } from "@/lib/socket";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";

export default function AgencyNetwork() {
  const [agencies, setAgencies] = useState([
    { id: 1, name: "Metro General Hospital", type: "hospital", status: "active", location: "Sector 14", units: 12 },
    { id: 2, name: "City Fire Department", type: "fire", status: "busy", location: "Downtown", units: 4 },
    { id: 3, name: "Central Police Station", type: "police", status: "active", location: "Sector 21", units: 15 },
    { id: 4, name: "Aero Rescue Corp", type: "air", status: "active", location: "Airport Base", units: 2 },
  ]);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    const socket = createSocket();
    socket.on("agencies", (data) => {
      if(data && data.length > 0) setAgencies(data);
    });
    return () => socket.disconnect();
  }, []);

  const filtered = useMemo(() => {
    if (filter === "all") return agencies;
    return agencies.filter((a) => a.type === filter);
  }, [agencies, filter]);

  return (
    <AppLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
          Agency Network
        </h1>
        <p className="text-gray-400">
          Connected emergency agencies & real-time status
        </p>
      </div>

      {/* FILTER BAR */}
      <div className="flex gap-3 mb-8 flex-wrap">
        {["all", "hospital", "fire", "police", "air"].map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
              filter === t
                ? "bg-blue-600/20 text-blue-400 border border-blue-500/50 shadow-[0_0_10px_rgba(59,130,246,0.2)]"
                : "bg-white/5 text-gray-400 border border-white/10 hover:bg-white/10 hover:text-white"
            }`}
          >
            {t.toUpperCase()}
          </button>
        ))}
      </div>

      {/* AGENCY CARDS */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((a) => (
          <motion.div
            key={a.id}
            whileHover={{ scale: 1.02, y: -2 }}
            className="glass-card rounded-2xl p-6"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h2 className="text-lg font-bold text-white mb-1">{a.name}</h2>
                <div className="flex items-center gap-2">
                  <span className={`text-xs px-2 py-0.5 rounded-full border ${
                    a.type === 'hospital' ? 'bg-blue-500/20 text-blue-400 border-blue-500/30' :
                    a.type === 'fire' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                    a.type === 'police' ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30' :
                    'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                  }`}>
                    {a.type.toUpperCase()}
                  </span>
                </div>
              </div>
              <span className={`text-xs px-3 py-1 rounded-full border ${
                a.status === "active" ? "bg-green-500/20 border-green-400/50 text-green-400" : 
                a.status === "busy" ? "bg-yellow-500/20 border-yellow-400/50 text-yellow-400" : 
                "bg-gray-500/20 border-gray-400/50 text-gray-400"
              }`}>
                {a.status.toUpperCase()}
              </span>
            </div>

            <div className="space-y-2 mb-6">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>📍</span> {a.location || "Unknown location"}
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <span>🚙</span> Units Available: <span className="text-white font-medium">{a.units}</span>
              </div>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 px-4 py-2 text-sm font-medium bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-colors">
                Details
              </button>
              <button className="flex-1 px-4 py-2 text-sm font-medium bg-blue-600/20 text-blue-400 border border-blue-500/30 rounded-lg hover:bg-blue-600/30 transition-colors">
                Contact
              </button>
            </div>
          </motion.div>
        ))}
        {filtered.length === 0 && (
          <div className="col-span-full text-center py-10 text-gray-500">
            No agencies found matching the filter.
          </div>
        )}
      </div>
    </AppLayout>
  );
}