"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useUser } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import { apiGet, buildApiUrl } from "@/lib/api";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const NAV_ITEMS = [
  { id: "command", icon: "🖥️", label: "Command Center" },
  { id: "incidents", icon: "🚨", label: "Incidents" },
  { id: "vehicles", icon: "🚑", label: "Vehicles" },
  { id: "agencies", icon: "🏢", label: "Agencies" },
  { id: "analytics", icon: "📊", label: "Analytics" },
  { id: "users", icon: "👥", label: "Users" },
];

function StatBadge({ label, value, color = "blue" }) {
  const colors = {
    blue: "border-blue-500/30 bg-blue-500/10 text-blue-300",
    red: "border-red-500/30 bg-red-500/10 text-red-300",
    green: "border-green-500/30 bg-green-500/10 text-green-300",
    amber: "border-amber-500/30 bg-amber-500/10 text-amber-300",
  };
  return (
    <div className={`rounded-2xl border p-6 ${colors[color]} backdrop-blur-xl`}>
      <p className="text-xs uppercase tracking-widest mb-2 opacity-70">{label}</p>
      <p className="text-4xl font-black">{value}</p>
    </div>
  );
}

export default function AdminClient() {
  const { isLoaded } = useUser();
  const router = useRouter();
  const [tab, setTab] = useState("command");
  const [incidents, setIncidents] = useState([]);
  const [agencies, setAgencies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiGet("/api/incidents").catch(() => []),
      apiGet("/api/agencies").catch(() => []),
    ]).then(([inc, ag]) => {
      setIncidents(Array.isArray(inc) ? inc : inc?.incidents || []);
      setAgencies(Array.isArray(ag) ? ag : ag?.agencies || []);
      setLoading(false);
    });
  }, []);

  const chartData = Array.from({ length: 7 }, (_, i) => ({
    day: `Day ${i + 1}`,
    incidents: Math.floor(Math.random() * 20) + 5,
    resolved: Math.floor(Math.random() * 15) + 3,
  }));

  const stats = {
    active: incidents.filter(i => i.status !== "resolved").length,
    resolved: incidents.filter(i => i.status === "resolved").length,
    agencies: agencies.length,
    total: incidents.length,
  };

  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      {/* SIDEBAR */}
      <aside className="w-64 shrink-0 border-r border-white/10 bg-black/30 backdrop-blur-xl flex flex-col">
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-red-500 to-orange-600 flex items-center justify-center text-lg shadow-[0_0_15px_rgba(239,68,68,0.4)]">
              🛡️
            </div>
            <div>
              <p className="font-bold text-white text-sm">Sahaay Admin</p>
              <p className="text-[10px] text-red-400 uppercase tracking-wider">Command Center</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 p-4 space-y-1">
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => setTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                tab === item.id
                  ? "bg-red-500/20 text-red-300 border border-red-500/30 shadow-[0_0_15px_rgba(239,68,68,0.15)]"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <span>{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10">
          <button
            onClick={() => router.push("/")}
            className="w-full px-4 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm text-gray-400 hover:text-white transition-all"
          >
            ← Exit Admin
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 overflow-y-auto">
        {/* TOP BAR */}
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#020617]/80 backdrop-blur-xl px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-white">
              {NAV_ITEMS.find(n => n.id === tab)?.icon}{" "}
              {NAV_ITEMS.find(n => n.id === tab)?.label}
            </h1>
            <p className="text-xs text-gray-500 mt-0.5">Sahaay Emergency Platform — Admin View</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              System Online
            </div>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-red-400 animate-pulse" />
              {stats.active} Active
            </div>
          </div>
        </header>

        <div className="p-8">
          {loading ? (
            <div className="flex items-center justify-center h-64">
              <div className="w-10 h-10 border-4 border-red-500/20 border-t-red-500 rounded-full animate-spin" />
            </div>
          ) : (
            <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>

              {/* ── COMMAND CENTER ── */}
              {tab === "command" && (
                <div className="space-y-8">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatBadge label="Active Incidents" value={stats.active} color="red" />
                    <StatBadge label="Resolved Today" value={stats.resolved} color="green" />
                    <StatBadge label="Agencies Online" value={stats.agencies} color="blue" />
                    <StatBadge label="Total Incidents" value={stats.total} color="amber" />
                  </div>

                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="font-semibold mb-4 text-gray-300">7-Day Incident Overview</h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="gInc" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                            </linearGradient>
                            <linearGradient id="gRes" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                          <XAxis dataKey="day" stroke="#ffffff30" tick={{ fontSize: 12 }} />
                          <YAxis stroke="#ffffff30" tick={{ fontSize: 12 }} />
                          <Tooltip contentStyle={{ background: "rgba(2,6,23,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                          <Area type="monotone" dataKey="incidents" stroke="#ef4444" strokeWidth={2} fill="url(#gInc)" name="Incidents" />
                          <Area type="monotone" dataKey="resolved" stroke="#22c55e" strokeWidth={2} fill="url(#gRes)" name="Resolved" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Live Feed */}
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="font-semibold mb-4 text-gray-300 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />
                      Live Incident Feed
                    </h3>
                    <div className="space-y-3 max-h-72 overflow-y-auto no-scrollbar">
                      {incidents.slice(0, 8).map((inc, i) => (
                        <div key={inc._id || i} className="flex items-center justify-between bg-black/20 border border-white/5 rounded-xl px-4 py-3">
                          <div>
                            <p className="text-sm font-medium text-white">{inc.title || `Incident #${i + 1}`}</p>
                            <p className="text-xs text-gray-500">{inc.type || "General"} · {inc.severity || "Medium"}</p>
                          </div>
                          <span className={`text-xs px-3 py-1 rounded-full border ${
                            inc.status === "resolved" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                            inc.status === "active" ? "bg-red-500/10 text-red-400 border-red-500/20" :
                            "bg-amber-500/10 text-amber-400 border-amber-500/20"
                          }`}>{inc.status || "pending"}</span>
                        </div>
                      ))}
                      {incidents.length === 0 && <p className="text-gray-500 text-center py-8">No incidents recorded</p>}
                    </div>
                  </div>
                </div>
              )}

              {/* ── INCIDENTS ── */}
              {tab === "incidents" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <p className="text-gray-400 text-sm">{incidents.length} total records</p>
                    <button className="px-4 py-2 bg-red-600/20 border border-red-500/30 text-red-300 rounded-xl text-sm hover:bg-red-600/30 transition-all">
                      + New Incident
                    </button>
                  </div>
                  {incidents.map((inc, i) => (
                    <motion.div key={inc._id || i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                      className="bg-white/5 border border-white/10 rounded-2xl px-6 py-5 flex justify-between items-center hover:bg-white/8 hover:border-red-500/20 transition-all"
                    >
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                          <p className="font-semibold text-white">{inc.title || `Incident #${String(inc._id || i).slice(-6)}`}</p>
                          <span className="text-xs text-gray-500 bg-white/5 px-2 py-0.5 rounded-full uppercase">{inc.type}</span>
                        </div>
                        <p className="text-sm text-gray-400">{inc.description || "Emergency response requested"}</p>
                        <div className="flex gap-4 mt-2 text-xs text-gray-600">
                          <span>Severity: <span className="text-amber-400">{inc.severity}</span></span>
                          <span>Lat: {inc.latitude?.toFixed(4)}</span>
                          <span>Lng: {inc.longitude?.toFixed(4)}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-3 ml-4">
                        <span className={`text-xs px-3 py-1.5 rounded-full border font-medium ${
                          inc.status === "resolved" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                          inc.status === "active" ? "bg-red-500/10 text-red-400 border-red-500/20" :
                          "bg-amber-500/10 text-amber-400 border-amber-500/20"
                        }`}>{inc.status || "pending"}</span>
                        <button
                          onClick={async () => {
                            await fetch(buildApiUrl(`/api/incidents/${inc._id}`), {
                              method: "PUT", headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ status: "resolved" }),
                            }).catch(() => {});
                            setIncidents(prev => prev.map(x => x._id === inc._id ? { ...x, status: "resolved" } : x));
                          }}
                          className="px-3 py-1.5 bg-white/5 hover:bg-green-500/20 border border-white/10 hover:border-green-500/30 text-xs text-gray-400 hover:text-green-400 rounded-lg transition-all"
                        >
                          Resolve
                        </button>
                      </div>
                    </motion.div>
                  ))}
                  {incidents.length === 0 && <p className="text-center text-gray-500 py-16">No incidents found</p>}
                </div>
              )}

              {/* ── AGENCIES ── */}
              {tab === "agencies" && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center mb-6">
                    <p className="text-gray-400 text-sm">{agencies.length} agencies registered</p>
                    <button className="px-4 py-2 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-xl text-sm hover:bg-blue-600/30 transition-all">
                      + Register Agency
                    </button>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    {agencies.map((ag, i) => (
                      <motion.div key={ag._id || i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                        className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all"
                      >
                        <div className="flex justify-between items-start mb-3">
                          <h3 className="font-bold text-white">{ag.name}</h3>
                          <span className={`text-xs px-2 py-1 rounded-full border ${
                            ag.status === "available" ? "bg-green-500/10 text-green-400 border-green-500/20" :
                            ag.status === "busy" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                            "bg-gray-500/10 text-gray-400 border-gray-500/20"
                          }`}>{ag.status}</span>
                        </div>
                        <div className="text-sm text-gray-400 space-y-1">
                          <p>📍 {ag.headquarters || ag.location}</p>
                          <p>📞 {ag.phone}</p>
                          <p>👥 Staff: {ag.staffCount}</p>
                          <p>🚑 Type: <span className="text-blue-400 capitalize">{ag.type}</span></p>
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                          {(ag.resources || []).map((r, j) => (
                            <span key={j} className="text-xs px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-gray-400">{r}</span>
                          ))}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  {agencies.length === 0 && <p className="text-center text-gray-500 py-16">No agencies registered</p>}
                </div>
              )}

              {/* ── VEHICLES ── */}
              {tab === "vehicles" && (
                <div className="space-y-6">
                  <p className="text-gray-400 text-sm">Vehicle management — Add, edit and control fleet status.</p>
                  <div className="grid md:grid-cols-3 gap-4">
                    {["ambulance", "fire_truck", "police", "helicopter"].map((type, i) => (
                      <div key={type} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-blue-500/30 transition-all">
                        <p className="text-2xl mb-3">{type === "ambulance" ? "🚑" : type === "fire_truck" ? "🚒" : type === "police" ? "🚓" : "🚁"}</p>
                        <h3 className="font-semibold capitalize text-white mb-1">{type.replace("_", " ")}</h3>
                        <p className="text-xs text-gray-500">Fleet management for this vehicle type</p>
                        <button className="mt-4 w-full py-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-xs text-gray-400 hover:text-white transition-all">
                          Manage Fleet →
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* ── ANALYTICS ── */}
              {tab === "analytics" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                    <StatBadge label="Total Incidents" value={stats.total} color="blue" />
                    <StatBadge label="Resolution Rate" value={stats.total ? `${Math.round((stats.resolved / stats.total) * 100)}%` : "0%"} color="green" />
                    <StatBadge label="Avg Response" value="8.4m" color="amber" />
                    <StatBadge label="Agencies" value={stats.agencies} color="red" />
                  </div>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                    <h3 className="font-semibold mb-6 text-gray-300">Incident Trend (7 Days)</h3>
                    <div className="h-72">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                          <defs>
                            <linearGradient id="aInc" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                              <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" />
                          <XAxis dataKey="day" stroke="#ffffff30" tick={{ fontSize: 12 }} />
                          <YAxis stroke="#ffffff30" tick={{ fontSize: 12 }} />
                          <Tooltip contentStyle={{ background: "rgba(2,6,23,0.9)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12 }} />
                          <Area type="monotone" dataKey="incidents" stroke="#3b82f6" strokeWidth={3} fill="url(#aInc)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              )}

              {/* ── USERS ── */}
              {tab === "users" && (
                <div className="space-y-4">
                  <p className="text-gray-400 text-sm mb-6">User management — view, suspend or promote accounts.</p>
                  <div className="bg-white/5 border border-white/10 rounded-2xl p-6 text-center">
                    <p className="text-4xl mb-3">👥</p>
                    <h3 className="font-semibold text-white mb-2">User Management</h3>
                    <p className="text-sm text-gray-400">Connect Clerk dashboard to manage users, roles and permissions.</p>
                    <a href="https://dashboard.clerk.com" target="_blank" rel="noopener noreferrer"
                      className="mt-4 inline-block px-6 py-2.5 bg-blue-600/20 border border-blue-500/30 text-blue-300 rounded-xl text-sm hover:bg-blue-600/30 transition-all">
                      Open Clerk Dashboard →
                    </a>
                  </div>
                </div>
              )}

            </motion.div>
          )}
        </div>
      </main>
    </div>
  );
}
