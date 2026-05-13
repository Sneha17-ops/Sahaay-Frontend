"use client";

import Sidebar from "./Sidebar";
import { motion } from "framer-motion";
import Notifications from "./Notifications";
import AIAssistant from "./AIAssistant";

export default function AppLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#020617] text-white">
      <Sidebar />
      <main className="flex-1 overflow-y-auto relative min-h-screen">
        {/* Glow Effects */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/10 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="relative z-10 p-6 md:p-10 w-full h-full max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full"
          >
            {children}
          </motion.div>
        </div>
        <Notifications />
        <AIAssistant />
      </main>
    </div>
  );
}
