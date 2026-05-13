"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createSocket } from "@/lib/socket";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const socket = createSocket();

    const addToast = (message, type = "info") => {
      const id = Date.now();
      setNotifications(prev => [...prev, { id, message, type }]);
      setTimeout(() => {
        setNotifications(prev => prev.filter(n => n.id !== id));
      }, 5000);
    };

    socket.on("alert", (data) => addToast(data.message || "Emergency Alert!", "error"));
    socket.on("incident_created", (data) => addToast(`New Incident Reported: ${data.id?.substring(0,6)}`, "warning"));
    socket.on("vehicle_assigned", (data) => addToast(`Vehicle Assigned to Incident ${data.incidentId?.substring(0,6)}`, "success"));

    return () => socket.disconnect();
  }, []);

  return (
    <div className="fixed top-6 right-6 z-[4000] flex flex-col gap-3 pointer-events-none">
      <AnimatePresence>
        {notifications.map(n => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9, x: 20 }}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-xl backdrop-blur-xl border shadow-lg w-80
              ${n.type === "error" ? "bg-red-500/20 border-red-500/50 text-red-100 shadow-[0_0_15px_rgba(239,68,68,0.4)]" :
              n.type === "success" ? "bg-green-500/20 border-green-500/50 text-green-100 shadow-[0_0_15px_rgba(34,197,94,0.4)]" :
              n.type === "warning" ? "bg-yellow-500/20 border-yellow-500/50 text-yellow-100 shadow-[0_0_15px_rgba(234,179,8,0.4)]" :
              "bg-blue-500/20 border-blue-500/50 text-blue-100 shadow-[0_0_15px_rgba(59,130,246,0.4)]"}
            `}
          >
            <span className="text-xl">
              {n.type === "error" ? "🚨" : n.type === "success" ? "✅" : n.type === "warning" ? "⚠️" : "ℹ️"}
            </span>
            <p className="text-sm font-medium flex-1">{n.message}</p>
            <button 
              onClick={() => setNotifications(prev => prev.filter(x => x.id !== n.id))}
              className="text-white/50 hover:text-white transition-colors text-lg leading-none"
            >
              ×
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
