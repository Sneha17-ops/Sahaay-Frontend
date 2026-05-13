"use client";

import { useState } from "react";
import AppLayout from "@/components/AppLayout";
import { motion, AnimatePresence } from "framer-motion";
import { apiPost } from "@/lib/api";
import { createSocket } from "@/lib/socket";

export default function ReportEmergencyPage() {
  const [step, setStep] = useState(1);
  const [type, setType] = useState("");
  const [location, setLocation] = useState(null);
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [incident, setIncident] = useState(null);
  const [status, setStatus] = useState("");

  const handleGetLocation = () => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
          setLoading(false);
        },
        (err) => {
          console.error(err);
          alert("Could not get location. Please enable location services.");
          setLoading(false);
        }
      );
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const data = await apiPost("/api/incidents", {
        type,
        lat: location.lat,
        lng: location.lng,
        description,
        status: "pending"
      });
      setIncident(data);
      setStatus("pending");
      setStep(4); // Tracking step

      const socket = createSocket();
      socket.on("incident_update", (update) => {
        if (update.id === data.id) {
          setStatus(update.status);
        }
      });
    } catch (e) {
      console.error(e);
      alert("Failed to report emergency.");
    } finally {
      setLoading(false);
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold mb-2">What is the emergency?</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                { id: "medical", icon: "🚑", label: "Medical", color: "bg-red-500/20 border-red-500/50 hover:bg-red-500/30", text: "text-red-200" },
                { id: "fire", icon: "🔥", label: "Fire", color: "bg-orange-500/20 border-orange-500/50 hover:bg-orange-500/30", text: "text-orange-200" },
                { id: "police", icon: "🚓", label: "Police", color: "bg-blue-500/20 border-blue-500/50 hover:bg-blue-500/30", text: "text-blue-200" },
              ].map(t => (
                <button
                  key={t.id}
                  onClick={() => { setType(t.id); setStep(2); }}
                  className={`p-6 rounded-2xl border transition-all flex flex-col items-center gap-3 ${t.color} ${type === t.id ? 'ring-2 ring-white shadow-lg' : ''}`}
                >
                  <span className="text-4xl">{t.icon}</span>
                  <span className={`font-semibold text-lg ${t.text}`}>{t.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold mb-2">Where are you?</h2>
            {location ? (
              <div className="p-4 bg-green-500/20 border border-green-500/50 rounded-xl text-green-200 flex items-center justify-between">
                <span>📍 Location Detected: {location.lat.toFixed(4)}, {location.lng.toFixed(4)}</span>
                <button onClick={() => setLocation(null)} className="text-sm underline">Retake</button>
              </div>
            ) : (
              <button 
                onClick={handleGetLocation}
                disabled={loading}
                className="w-full py-4 bg-blue-600/20 hover:bg-blue-600/30 border border-blue-500/50 text-blue-200 rounded-xl font-medium transition-all flex justify-center items-center gap-2"
              >
                {loading ? <span className="animate-pulse">Detecting...</span> : <><span>📍</span> Auto-Detect Location</>}
              </button>
            )}
            
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(1)} className="px-6 py-2 text-gray-400 hover:text-white transition-colors">Back</button>
              <button 
                onClick={() => setStep(3)} 
                disabled={!location}
                className={`px-6 py-2 rounded-lg font-medium transition-colors ${location ? 'bg-blue-600 hover:bg-blue-500 text-white' : 'bg-white/5 text-gray-500 cursor-not-allowed'}`}
              >
                Next
              </button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col gap-4">
            <h2 className="text-2xl font-bold mb-2">Provide Details (Optional)</h2>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe the situation briefly (e.g. 2 people injured, severe bleeding...)"
              className="w-full h-32 bg-white/5 border border-white/10 rounded-xl p-4 text-white focus:outline-none focus:border-blue-500 transition-colors resize-none"
            />
            <div className="flex justify-between mt-4">
              <button onClick={() => setStep(2)} className="px-6 py-2 text-gray-400 hover:text-white transition-colors">Back</button>
              <button 
                onClick={handleSubmit} 
                disabled={loading}
                className="px-8 py-3 rounded-xl font-bold bg-red-600 hover:bg-red-500 text-white transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] flex items-center gap-2"
              >
                {loading ? "Sending..." : "🚨 DISPATCH NOW"}
              </button>
            </div>
          </motion.div>
        );
      case 4:
        return (
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center text-center gap-6 py-8">
            <div className="w-20 h-20 bg-green-500/20 border border-green-500 flex items-center justify-center rounded-full shadow-[0_0_30px_rgba(34,197,94,0.3)] mb-4">
              <span className="text-4xl">✅</span>
            </div>
            <h2 className="text-3xl font-bold text-white">Emergency Reported</h2>
            <p className="text-gray-400 max-w-md">Your emergency has been logged. AI is currently routing the nearest available unit.</p>
            
            <div className="w-full max-w-md bg-white/5 border border-white/10 p-6 rounded-2xl mt-4">
              <h3 className="text-lg font-semibold mb-4 text-left">Live Status</h3>
              <div className="flex flex-col gap-4 relative">
                {/* Timeline Line */}
                <div className="absolute left-[11px] top-2 bottom-2 w-0.5 bg-white/10 z-0" />
                
                {[
                  { s: "pending", label: "Request Received", desc: "Finding nearest unit" },
                  { s: "active", label: "Unit Dispatched", desc: "Vehicle is on the way" },
                  { s: "resolved", label: "Arrived", desc: "Help is on scene" }
                ].map((item, idx) => {
                  const isActive = status === item.s || (status === "active" && idx <= 1) || (status === "resolved");
                  const isCurrent = status === item.s;
                  return (
                    <div key={item.s} className={`flex gap-4 relative z-10 transition-opacity duration-500 ${isActive ? 'opacity-100' : 'opacity-40'}`}>
                      <div className={`w-6 h-6 rounded-full flex shrink-0 items-center justify-center border-2 ${isActive ? 'bg-blue-600 border-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.5)]' : 'bg-[#020617] border-white/20'}`}>
                        {isActive && <div className="w-2 h-2 bg-white rounded-full" />}
                      </div>
                      <div className="text-left">
                        <h4 className={`font-medium ${isCurrent ? 'text-blue-400' : 'text-white'}`}>{item.label}</h4>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.div>
        );
    }
  };

  return (
    <AppLayout>
      <div className="max-w-3xl mx-auto py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-red-400 to-orange-400">
            Report Emergency
          </h1>
          <p className="text-gray-400 mt-2">Instantly dispatch emergency services to your location.</p>
        </div>

        <div className="glass-card p-8 rounded-3xl min-h-[400px]">
          {step < 4 && (
            <div className="flex gap-2 mb-8">
              {[1, 2, 3].map(s => (
                <div key={s} className={`h-2 flex-1 rounded-full transition-all duration-300 ${s <= step ? 'bg-blue-600' : 'bg-white/10'}`} />
              ))}
            </div>
          )}
          <AnimatePresence mode="wait">
            {renderStep()}
          </AnimatePresence>
        </div>
      </div>
    </AppLayout>
  );
}
