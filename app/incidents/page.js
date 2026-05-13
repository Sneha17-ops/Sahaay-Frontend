"use client";

import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { apiGet } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

export default function IncidentsPage() {
  const [incidents, setIncidents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");
  const [dateFilter, setDateFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [selectedIncident, setSelectedIncident] = useState(null);

  useEffect(() => {
    const fetchIncidents = async () => {
      try {
        const data = await apiGet("/api/incidents");
        setIncidents(data || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchIncidents();
  }, []);

  const filteredIncidents = incidents.filter(i => {
    if (filter !== "all" && i.status !== filter) return false;
    if (search && !i.id?.includes(search) && !i.description?.toLowerCase().includes(search.toLowerCase())) return false;
    
    // Simple mock date filtering since backend doesn't provide createdAt yet in this context
    if (dateFilter === "today") {
      // Assuming i.timestamp or similar, falling back to true if not present for safety
      if (i.createdAt && new Date(i.createdAt).toDateString() !== new Date().toDateString()) return false;
    }
    
    return true;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'active': return <span className="bg-red-500/20 text-red-400 border border-red-500/30 px-3 py-1 rounded-full text-xs">Active</span>;
      case 'pending': return <span className="bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 px-3 py-1 rounded-full text-xs">Pending</span>;
      case 'resolved': return <span className="bg-green-500/20 text-green-400 border border-green-500/30 px-3 py-1 rounded-full text-xs">Resolved</span>;
      default: return <span className="bg-gray-500/20 text-gray-400 border border-gray-500/30 px-3 py-1 rounded-full text-xs">{status}</span>;
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-80px)]">
        <div className="flex justify-between items-end mb-6">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-400">
              Incident Logs
            </h1>
            <p className="text-gray-400">Comprehensive list of all recorded emergencies</p>
          </div>
          <div className="flex gap-4">
            <input 
              type="text" 
              placeholder="Search ID or description..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 w-64"
            />
            <select 
              value={dateFilter} 
              onChange={(e) => setDateFilter(e.target.value)}
              className="bg-[#0b1220] border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 text-white"
            >
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
            </select>
            <select 
              value={filter} 
              onChange={(e) => setFilter(e.target.value)}
              className="bg-[#0b1220] border border-white/10 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 text-white"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="pending">Pending</option>
              <option value="resolved">Resolved</option>
            </select>
          </div>
        </div>

        <div className="glass-card rounded-2xl flex-1 overflow-hidden flex flex-col">
          <div className="overflow-x-auto flex-1">
            <table className="w-full text-left text-sm text-gray-400">
              <thead className="text-xs uppercase bg-white/5 border-b border-white/10 sticky top-0 z-10 backdrop-blur-md">
                <tr>
                  <th className="px-6 py-4 font-medium text-gray-300">ID</th>
                  <th className="px-6 py-4 font-medium text-gray-300">Description</th>
                  <th className="px-6 py-4 font-medium text-gray-300">Location</th>
                  <th className="px-6 py-4 font-medium text-gray-300">Status</th>
                  <th className="px-6 py-4 font-medium text-gray-300 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-10 text-center">Loading incidents...</td>
                  </tr>
                ) : filteredIncidents.length === 0 ? (
                  <tr>
                    <td colSpan="5" className="px-6 py-10 text-center">No incidents found</td>
                  </tr>
                ) : (
                  filteredIncidents.map((i) => (
                    <tr key={i.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="px-6 py-4 font-mono font-medium text-white">{i.id?.substring(0,8)}</td>
                      <td className="px-6 py-4 text-gray-300">{i.description || "Emergency Call"}</td>
                      <td className="px-6 py-4 font-mono text-xs">{i.lat?.toFixed(4)}, {i.lng?.toFixed(4)}</td>
                      <td className="px-6 py-4">{getStatusBadge(i.status)}</td>
                      <td className="px-6 py-4 text-right">
                        <button 
                          onClick={() => setSelectedIncident(i)}
                          className="text-blue-400 hover:text-blue-300 transition-colors px-3 py-1 bg-blue-500/10 rounded-full border border-blue-500/20"
                        >
                          View Details
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* DETAILED VIEW MODAL */}
      <AnimatePresence>
        {selectedIncident && (
          <div className="fixed inset-0 z-[5000] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedIncident(null)}
              className="absolute inset-0 bg-[#020617]/80 backdrop-blur-xl"
            />
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="relative w-full max-w-2xl bg-white/10 backdrop-blur-3xl rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.5)] border border-white/20 p-8"
            >
              <button
                onClick={() => setSelectedIncident(null)}
                className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors text-gray-400 hover:text-white"
              >
                ✕
              </button>
              
              <div className="flex justify-between items-start mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-1">Incident Details</h2>
                  <p className="text-gray-400 font-mono text-sm">ID: {selectedIncident.id}</p>
                </div>
                {getStatusBadge(selectedIncident.status)}
              </div>

              <div className="grid grid-cols-2 gap-6 mb-8">
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div className="text-xs text-gray-400 mb-1">Location</div>
                  <div className="font-medium text-white">{selectedIncident.lat?.toFixed(5)}, {selectedIncident.lng?.toFixed(5)}</div>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div className="text-xs text-gray-400 mb-1">Type</div>
                  <div className="font-medium text-white capitalize">{selectedIncident.type || "General Emergency"}</div>
                </div>
                <div className="col-span-2 p-4 bg-white/5 border border-white/10 rounded-xl">
                  <div className="text-xs text-gray-400 mb-1">Description</div>
                  <div className="font-medium text-white">{selectedIncident.description || "No description provided."}</div>
                </div>
              </div>

              <h3 className="text-lg font-semibold mb-4 text-white">Event Timeline</h3>
              <div className="flex flex-col gap-6 relative">
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/10 z-0" />
                
                {[
                  { s: "pending", label: "Request Received", time: "10:00 AM" },
                  { s: "active", label: "Unit Dispatched", time: "10:02 AM" },
                  { s: "resolved", label: "Arrived on Scene", time: "10:15 AM" }
                ].map((item, idx) => {
                  const isActive = selectedIncident.status === item.s || 
                                  (selectedIncident.status === "active" && idx <= 1) || 
                                  (selectedIncident.status === "resolved");
                  
                  return (
                    <div key={item.s} className={`flex gap-4 relative z-10 transition-all ${isActive ? 'opacity-100' : 'opacity-40 grayscale'}`}>
                      <div className={`w-6 h-6 rounded-full flex shrink-0 items-center justify-center border-2 ${isActive ? 'bg-blue-600 border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-[#020617] border-white/20'}`}>
                        {isActive && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div className="flex-1 flex justify-between">
                        <div>
                          <h4 className={`font-medium ${isActive ? 'text-white' : 'text-gray-400'}`}>{item.label}</h4>
                          <p className="text-xs text-gray-500">System Log</p>
                        </div>
                        <div className="text-xs text-gray-400">{isActive ? item.time : '--:--'}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AppLayout>
  );
}