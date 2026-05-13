"use client";

import { useEffect, useMemo, useState } from "react";
import { createSocket } from "@/lib/socket";
import { motion } from "framer-motion";
import { apiGet, buildApiUrl } from "@/lib/api";
import AppLayout from "@/components/AppLayout";
import StatCard from "@/components/StatCard";

export default function AgencyDashboard() {
  const [agency, setAgency] = useState(null);
  const [units, setUnits] = useState([]);
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await apiGet("/api/agency/me").catch(() => null);
        // Fallback for demo purposes if backend isn't ready
        if (!data) {
          const allUnits = await apiGet("/api/units").catch(() => []);
          const allIncidents = await apiGet("/api/incidents").catch(() => []);
          setAgency({ name: "Central Metro Agency", location: "Sector 42" });
          setUnits(allUnits?.slice(0, 5) || []);
          setIncidents(allIncidents?.slice(0, 3) || []);
        } else {
          setAgency(data.agency);
          setUnits(data.units);
          setIncidents(data.incidents);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    const socket = createSocket();
    socket.on("agency-update", (data) => {
      if (data?.units) setUnits(data.units);
      if (data?.incidents) setIncidents(data.incidents);
    });

    return () => socket.disconnect();
  }, []);

  const stats = useMemo(() => {
    return {
      totalUnits: units.length,
      activeUnits: units.filter((u) => u.status === "active").length,
      assignedIncidents: incidents.filter((i) => i.status !== "resolved").length,
    };
  }, [units, incidents]);

  const updateUnitStatus = async (id, status) => {
    try {
      await fetch(buildApiUrl(`/api/units/${id}`), {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
    } catch (e) {
      console.error(e);
    }

    // Optimistic update
    setUnits((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status } : u))
    );
  };

  if (loading) {
    return (
      <AppLayout>
        <div className="h-full flex items-center justify-center text-gray-500">
          Loading agency dashboard...
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="mb-8 flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            {agency?.name || "Agency Hub"}
          </h1>
          <p className="text-gray-400">
            Manage your localized fleet and active assignments
          </p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm">
          <span className="text-gray-400">Region:</span>
          <span className="font-medium text-white">{agency?.location || "Central Sector"}</span>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        <StatCard title="Total Fleet Size" value={stats.totalUnits} glow="blue" icon="🏢" />
        <StatCard title="Units on Standby" value={stats.activeUnits} glow="green" icon="✅" />
        <StatCard title="Active Assignments" value={stats.assignedIncidents} glow="yellow" icon="🚨" />
      </div>

      <div className="grid md:grid-cols-2 gap-6 h-[calc(100vh-320px)] min-h-[400px]">
        {/* UNITS */}
        <div className="glass-card rounded-2xl flex flex-col overflow-hidden">
          <div className="p-5 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              🚑 Fleet Status
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
            {units.length === 0 ? (
              <div className="text-center text-gray-500 py-10">No units registered to this agency</div>
            ) : (
              units.map((u) => (
                <motion.div
                  key={u.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 flex justify-between items-center group hover:border-blue-500/30 transition-all"
                >
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-semibold group-hover:text-blue-400 transition-colors">
                        Unit #{u.id?.substring(0,6)}
                      </p>
                      <span className="text-xs text-gray-500 uppercase">{u.type}</span>
                    </div>
                    <p className="text-xs text-gray-400">
                      Status:{" "}
                      <span
                        className={
                          u.status === "active" ? "text-green-400" : u.status === "busy" ? "text-yellow-400" : "text-gray-400"
                        }
                      >
                        {u.status?.toUpperCase() || 'UNKNOWN'}
                      </span>
                    </p>
                  </div>

                  <div className="flex gap-2">
                    <button
                      onClick={() => updateUnitStatus(u.id, "active")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        u.status === "active" 
                          ? "bg-green-500/20 text-green-400 border border-green-500/30" 
                          : "bg-white/5 text-gray-400 border border-white/10 hover:bg-green-500/10 hover:text-green-400 hover:border-green-500/20"
                      }`}
                    >
                      Standby
                    </button>
                    <button
                      onClick={() => updateUnitStatus(u.id, "busy")}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        u.status === "busy" 
                          ? "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30" 
                          : "bg-white/5 text-gray-400 border border-white/10 hover:bg-yellow-500/10 hover:text-yellow-400 hover:border-yellow-500/20"
                      }`}
                    >
                      Busy
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* INCIDENTS */}
        <div className="glass-card rounded-2xl flex flex-col overflow-hidden">
          <div className="p-5 border-b border-white/10 bg-white/5">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              🚨 Assigned Incidents
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
            {incidents.length === 0 ? (
              <div className="text-center text-gray-500 py-10">No active assignments</div>
            ) : (
              incidents.map((i) => (
                <motion.div
                  key={i.id}
                  whileHover={{ scale: 1.02 }}
                  className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-yellow-500/30 transition-all"
                >
                  <div className="flex justify-between items-start mb-2">
                    <p className="text-sm font-semibold">Incident #{i.id?.substring(0,6)}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full border ${
                      i.status === 'active' ? 'bg-red-500/20 text-red-400 border-red-500/30' :
                      i.status === 'resolved' ? 'bg-green-500/20 text-green-400 border-green-500/30' :
                      'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
                    }`}>
                      {i.status}
                    </span>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{i.description || "Emergency response requested"}</p>
                  <div className="text-xs font-mono text-gray-500 bg-[#020617]/50 rounded p-2">
                    LOC: {i.lat?.toFixed(4)}, {i.lng?.toFixed(4)}
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}