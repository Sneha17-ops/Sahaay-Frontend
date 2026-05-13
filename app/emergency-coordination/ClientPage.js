"use client";

import { useEffect, useState } from "react";
import AppLayout from "@/components/AppLayout";
import { apiGet } from "@/lib/api";
import { createSocket } from "@/lib/socket";

export default function EmergencyCoordinationClient() {
  const [incidents, setIncidents] = useState([]);
  const [units, setUnits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedIncident, setSelectedIncident] = useState(null);
  const [messages, setMessages] = useState([
    { role: 'system', text: 'Coordination channel initialized.' }
  ]);
  const [chatInput, setChatInput] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [inc, un] = await Promise.all([
          apiGet("/api/incidents"),
          apiGet("/api/units")
        ]);
        setIncidents(inc || []);
        setUnits(un || []);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    fetchData();

    const socket = createSocket();
    socket.on("incidents", setIncidents);
    socket.on("units", setUnits);
    socket.on("incident_update", (update) => {
      setIncidents(prev => prev.map(i => i.id === update.id ? { ...i, ...update } : i));
    });

    return () => socket.disconnect();
  }, []);

  const handleDispatch = async (unit) => {
    if (!selectedIncident) return;
    
    try {
      // Mocking the agency ID from the unit for now if not present
      const agencyId = unit.agencyId || "645a1b2c3d4e5f6a7b8c9d0e"; // Fallback to a seeded agency ID
      
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'}/api/incidents/assign`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          incidentId: selectedIncident.id || selectedIncident._id,
          agencyId: agencyId,
          status: 'active'
        })
      });
      
      if (res.ok) {
        setMessages(prev => [...prev, { 
          role: 'system', 
          text: `Unit #${unit.id?.substring(0,6)} dispatched to Incident #${selectedIncident.id?.substring(0,6)}.` 
        }]);
        // The socket should update the incidents list automatically, but we can optimistically update
        setSelectedIncident(prev => ({ ...prev, status: 'active' }));
      }
    } catch (e) {
      console.error("Dispatch error", e);
    }
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    setMessages(prev => [...prev, { role: 'user', text: chatInput }]);
    setChatInput("");
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'bg-red-500/20 text-red-400 border-red-500/30';
      case 'pending': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'resolved': return 'bg-green-500/20 text-green-400 border-green-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  return (
    <AppLayout>
      <div className="flex flex-col h-[calc(100vh-80px)]">
        <div className="mb-6">
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Emergency Coordination
          </h1>
          <p className="text-gray-400">Live communication and incident assignment</p>
        </div>

        <div className="flex-1 flex gap-6 min-h-0">
          {/* Incidents List */}
          <div className="w-1/3 glass-card rounded-2xl flex flex-col overflow-hidden shrink-0">
            <div className="p-4 border-b border-white/10 bg-white/5">
              <h2 className="font-semibold text-lg">Active Incidents</h2>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
              {loading ? (
                <div className="text-gray-400">Loading...</div>
              ) : incidents.filter(i => i.status !== 'resolved').length === 0 ? (
                <div className="text-gray-400 text-center py-10">No active incidents</div>
              ) : (
                incidents.filter(i => i.status !== 'resolved').map((i) => (
                  <div
                    key={i.id}
                    onClick={() => setSelectedIncident(i)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedIncident?.id === i.id
                        ? "bg-blue-600/20 border-blue-500/50 shadow-[0_0_15px_rgba(59,130,246,0.2)]"
                        : "bg-white/5 border-white/10 hover:bg-white/10"
                    }`}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="font-semibold text-sm">Incident #{i.id?.substring(0,6)}</span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(i.status)}`}>
                        {i.status}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 line-clamp-2 mb-2">{i.description || "Emergency reported at location."}</p>
                    <div className="text-xs font-mono text-gray-500">
                      {i.lat?.toFixed(4)}, {i.lng?.toFixed(4)}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Coordination Panel */}
          <div className="flex-1 glass-card rounded-2xl flex flex-col overflow-hidden">
            {selectedIncident ? (
              <>
                <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold mb-1">Incident #{selectedIncident.id?.substring(0,6)}</h2>
                    <p className="text-gray-400 text-sm">Location: {selectedIncident.lat?.toFixed(4)}, {selectedIncident.lng?.toFixed(4)}</p>
                  </div>
                  <div className={`px-4 py-1.5 rounded-full border font-medium ${getStatusColor(selectedIncident.status)}`}>
                    {selectedIncident.status.toUpperCase()}
                  </div>
                </div>

                <div className="flex-1 flex p-6 gap-6 min-h-0">
                  <div className="flex-1 flex flex-col">
                    <h3 className="font-semibold text-lg mb-4">Available Units</h3>
                    <div className="flex-1 overflow-y-auto space-y-2 no-scrollbar border border-white/10 rounded-xl p-3 bg-white/5">
                      {units.filter(u => u.status === 'available' || u.status === 'active').map(u => (
                        <div key={u.id} className="flex justify-between items-center p-3 border border-white/10 bg-black/20 rounded-lg hover:border-blue-500/30 transition-colors">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">
                              {u.type === 'ambulance' ? '🚑' : u.type === 'fire_truck' ? '🚒' : u.type === 'police' ? '🚓' : '🚁'}
                            </span>
                            <div>
                              <div className="font-medium text-sm">Unit #{u.id?.substring(0,6)}</div>
                              <div className="text-xs text-gray-400 uppercase">{u.type}</div>
                            </div>
                          </div>
                          <button 
                            onClick={() => handleDispatch(u)}
                            className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded-lg text-xs font-medium transition-colors"
                          >
                            Dispatch
                          </button>
                        </div>
                      ))}
                      {units.filter(u => u.status === 'available' || u.status === 'active').length === 0 && (
                        <div className="text-gray-500 text-center py-4">No available units</div>
                      )}
                    </div>
                  </div>

                  <div className="w-1/3 flex flex-col">
                    <h3 className="font-semibold text-lg mb-4">Live Comms</h3>
                    <div className="flex-1 border border-white/10 rounded-xl bg-white/5 p-4 flex flex-col relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#020617]/80 pointer-events-none z-10" />
                      <div className="text-xs text-gray-500 text-center mb-4">Chat encrypted</div>
                      
                      <div className="space-y-4 flex-1 overflow-y-auto no-scrollbar z-0 pb-10">
                        {messages.map((msg, idx) => (
                          <div 
                            key={idx} 
                            className={`p-3 rounded-lg text-sm ${
                              msg.role === 'system' 
                                ? 'bg-white/5 border border-white/5 text-gray-400 w-full text-center italic' 
                                : msg.role === 'user'
                                  ? 'bg-blue-600/30 border border-blue-500/30 rounded-tr-none self-end ml-auto w-4/5'
                                  : 'bg-white/10 rounded-tl-none w-4/5'
                            }`}
                          >
                            {msg.text}
                          </div>
                        ))}
                      </div>

                      <div className="mt-4 pt-4 border-t border-white/10 flex gap-2 z-20 bg-[#020617]/50 backdrop-blur-md rounded-b-xl">
                        <input 
                          type="text" 
                          placeholder="Type message..." 
                          value={chatInput}
                          onChange={(e) => setChatInput(e.target.value)}
                          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                          className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-blue-500" 
                        />
                        <button 
                          onClick={handleSendMessage}
                          className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                        >
                          Send
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-gray-500">
                <span className="text-6xl mb-4 opacity-20">🤝</span>
                <p>Select an incident to begin coordination</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}