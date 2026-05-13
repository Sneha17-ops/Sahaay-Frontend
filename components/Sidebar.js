"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { name: "Dashboard", path: "/dashboard", icon: "📊" },
  { name: "Report Emergency", path: "/report", icon: "🚨" },
  { name: "Ambulance Track", path: "/ambulance-tracking", icon: "🚑" },
  { name: "Fire Response", path: "/fire-truck-tracking", icon: "🚒" },
  { name: "Helicopter Air", path: "/helicopter-tracking", icon: "🚁" },
  { name: "Coordination", path: "/emergency-coordination", icon: "🤝" },
  { name: "Incidents", path: "/incidents", icon: "📋" },
  { name: "Nearby Services", path: "/nearby", icon: "🏥" },
  { name: "Analytics", path: "/analytics", icon: "📈" },
  { name: "Agency Hub", path: "/agency-dashboard", icon: "🏢" },
  { name: "Profile", path: "/profile", icon: "👤" },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <div className="w-64 glass-panel border-r border-white/10 p-6 hidden md:flex flex-col shrink-0 min-h-screen sticky top-0 h-screen">
      <Link href="/">
        <div className="flex items-center gap-3 mb-8 cursor-pointer">
          <img
            src="/assets/images/3D Sahaay logo with shield emblem.png"
            alt="Sahaay Logo"
            className="w-10 h-10 object-contain drop-shadow-[0_0_15px_rgba(59,130,246,0.5)]"
          />
          <h2 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400 drop-shadow-[0_0_10px_rgba(59,130,246,0.3)]">
            Sahaay
          </h2>
        </div>
      </Link>

      <nav className="space-y-2 text-sm flex-1 overflow-y-auto no-scrollbar">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.path || pathname.startsWith(item.path + "/");

          return (
            <Link key={item.path} href={item.path}>
              <motion.div
                whileHover={{ scale: 1.02, x: 4 }}
                whileTap={{ scale: 0.98 }}
                className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all duration-200 ${
                  isActive
                    ? "bg-blue-600/20 text-blue-400 border border-blue-500/30 shadow-[0_0_15px_rgba(59,130,246,0.15)]"
                    : "text-gray-400 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span className="font-medium">{item.name}</span>
              </motion.div>
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 pt-6 border-t border-white/10">
        <div className="text-xs text-gray-500 text-center">
          Sahaay AI System v1.0 <br />
          Production Build
        </div>
      </div>
    </div>
  );
}
