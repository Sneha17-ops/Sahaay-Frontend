"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function ModuleCard({ name, path, icon, description }) {
  return (
    <Link href={path}>
      <motion.div
        whileHover={{ scale: 1.02, y: -2 }}
        whileTap={{ scale: 0.98 }}
        className="glass-card p-6 rounded-2xl cursor-pointer h-full flex flex-col justify-between group relative overflow-hidden"
      >
        <div className="absolute -right-4 -bottom-4 opacity-5 text-8xl group-hover:opacity-10 group-hover:scale-110 transition-all duration-300">
          {icon}
        </div>
        
        <div>
          <div className="text-4xl mb-4 drop-shadow-md group-hover:scale-110 transition-transform origin-left">
            {icon}
          </div>
          <h2 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">
            {name}
          </h2>
          {description && (
            <p className="text-sm text-gray-400 line-clamp-2">
              {description}
            </p>
          )}
        </div>

        <div className="mt-6 flex justify-end">
          <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center group-hover:bg-blue-600/20 group-hover:text-blue-400 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14"></path>
              <path d="m12 5 7 7-7 7"></path>
            </svg>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}
