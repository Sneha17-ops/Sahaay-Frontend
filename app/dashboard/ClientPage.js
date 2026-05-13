"use client";

import { useEffect, useMemo, useState } from "react";
import { createSocket } from "@/lib/socket";
import { MapContainer, TileLayer } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import AppLayout from "@/components/AppLayout";
import StatCard from "@/components/StatCard";
import ModuleCard from "@/components/ModuleCard";
import { apiGet } from "@/lib/api";
import Link from "next/link";

export default function DashboardClient() {
  const [units, setUnits] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [alert, setAlert] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Initial fetch
    const fetchData = async () => {
      try {
        const [unitsData, incidentsData] = await Promise.all([
          apiGet("/api/units").catch(() => []),
          apiGet("/api/incidents").catch(() => [])
        ]);
        setUnits(unitsData || []);
        setIncidents(incidentsData || []);
      } catch (e) {
        console.error("Failed to fetch initial data", e);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();

    // Socket listeners
    const socket = createSocket();

    socket.on("units", setUnits);
    socket.on("incidents", setIncidents);

    socket.on("alert", (data) => {
      setAlert(data);
      setTimeout(() => setAlert(null), 4000);
    });

    return () => socket.disconnect();
  }, []);

  const stats = useMemo(() => {
    const totalUnits = units?.length || 0;
    const activeUnits = units?.filter(u => u.status === "active")?.length || 0;
    const busyUnits = units?.filter(u => u.status === "busy")?.length || 0;
    const activeIncidents = incidents?.filter(i => i.status !== "resolved")?.length || 0;

    return { total: totalUnits, active: activeUnits, busy: busyUnits, incidents: activeIncidents };
  }, [units, incidents]);

  return (
    <AppLayout>
      {/* 🚨 ALERT */}
      {alert && (
        <div className="fixed top-6 right-6 z-[2000] bg-red-500/20 border border-red-400 px-5 py-3 rounded-xl backdrop-blur-xl shadow-[0_0_15px_rgba(239,68,68,0.5)] flex items-center gap-3">
          <span className="text-xl">⚠️</span>
          <span>{alert.message || "Emergency Alert!"}</span>
        </div>
      )}

      {/* HEADER */}
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            Control Center
          </h1>
          <p className="text-gray-400 mt-2">Real-time AI emergency response overview</p>
        </div>
        <div className="flex gap-2">
          <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            System Online
          </div>
        </div>
      </div>

      {/* 🚀 QUICK ACTIONS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <Link href="/report">
          <button className="w-full flex items-center justify-center gap-3 bg-red-600/20 hover:bg-red-600/30 border border-red-500/50 text-red-100 py-4 rounded-2xl transition-all shadow-[0_0_20px_rgba(239,68,68,0.2)] hover:shadow-[0_0_25px_rgba(239,68,68,0.4)]">
            <span className="text-2xl">🚨</span>
            <span className="font-semibold text-lg">Report Emergency</span>
          </button>
        </Link>
        <button 
          onClick={() => {
            if (navigator.geolocation) {
              navigator.geolocation.getCurrentPosition((pos) => {
                alert(`Location Shared: ${pos.coords.latitude}, ${pos.coords.longitude}`);
              });
            }
          }}
          className="w-full flex items-center justify-center gap-3 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/50 text-blue-100 py-4 rounded-2xl transition-all shadow-[0_0_20px_rgba(59,130,246,0.2)]"
        >
          <span className="text-2xl">📍</span>
          <span className="font-semibold text-lg">Share Location</span>
        </button>
        <a href="tel:112" className="w-full">
          <button className="w-full flex items-center justify-center gap-3 bg-green-600/20 hover:bg-green-600/30 border border-green-500/50 text-green-100 py-4 rounded-2xl transition-all shadow-[0_0_20px_rgba(34,197,94,0.2)]">
            <span className="text-2xl">📞</span>
            <span className="font-semibold text-lg">Call 112</span>
          </button>
        </a>
      </div>

      {/* 📊 STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Active Incidents" value={loading ? "..." : stats.incidents} glow="red" icon="🔥" />
        <StatCard title="Total Units" value={loading ? "..." : stats.total} glow="blue" icon="🚑" />
        <StatCard title="Units Available" value={loading ? "..." : stats.active} glow="green" icon="✅" />
        <StatCard title="Units Dispatched" value={loading ? "..." : stats.busy} glow="yellow" icon="🚨" />
      </div>

      {/* 🗺️ & ACTIVITY */}
      <div className="grid lg:grid-cols-3 gap-6 mb-8">
        {/* 🗺️ MINI MAP */}
        <div className="lg:col-span-2 h-[400px] rounded-2xl overflow-hidden glass-card p-2">
          <div className="w-full h-full rounded-xl overflow-hidden relative">
            <MapContainer
              center={[28.6139, 77.2090]}
              zoom={11}
              className="h-full w-full z-0"
            >
              <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
            </MapContainer>
            <div className="absolute top-4 left-4 z-[1000] glass-panel px-3 py-1 rounded-full text-xs font-medium">
              Live Overview Map
            </div>
          </div>
        </div>

        {/* 📜 LIVE FEED */}
        <div className="glass-card p-5 rounded-2xl flex flex-col h-[400px]">
          <h2 className="mb-4 font-semibold text-lg flex items-center gap-2">
            <span className="text-blue-400 animate-pulse">●</span> Live Activity
          </h2>

          <div className="flex-1 space-y-3 overflow-y-auto no-scrollbar pr-2">
            {loading ? (
              <div className="text-center text-gray-500 py-10">Loading feed...</div>
            ) : incidents?.length === 0 ? (
              <div className="text-center text-gray-500 py-10">No recent activity</div>
            ) : (
              incidents.slice(0, 10).map((i, idx) => (
                <div key={i.id || idx} className="text-sm bg-white/5 border border-white/5 p-3 rounded-xl hover:bg-white/10 transition-colors">
                  <div className="flex justify-between items-start mb-1">
                    <span className="font-medium text-white">Incident #{i.id?.substring(0, 6) || "N/A"}</span>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      i.status === 'resolved' ? 'bg-green-500/20 text-green-400' :
                      i.status === 'active' ? 'bg-red-500/20 text-red-400' : 'bg-yellow-500/20 text-yellow-400'
                    }`}>
                      {i.status}
                    </span>
                  </div>
                  <p className="text-gray-400 text-xs truncate">{i.description || "Emergency reported"}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 🚀 QUICK ACTIONS */}
      <div>
        <h2 className="text-xl font-bold mb-4">Quick Modules</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ModuleCard 
            name="Coordination" 
            path="/emergency-coordination" 
            icon="🤝" 
            description="Manage live incidents and dispatch units."
          />
          <ModuleCard 
            name="Track Ambulance" 
            path="/ambulance-tracking" 
            icon="🚑" 
            description="Real-time ambulance routing and ETA."
          />
          <ModuleCard 
            name="Air Rescue" 
            path="/helicopter-map" 
            icon="🚁" 
            description="High-speed aerial rescue coordination."
          />
          <ModuleCard 
            name="Analytics" 
            path="/analytics" 
            icon="📈" 
            description="System performance and response times."
          />
        </div>
      </div>
    </AppLayout>
  );
}