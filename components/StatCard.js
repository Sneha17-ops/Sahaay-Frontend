"use client";

import { motion, useSpring, useTransform, animate } from "framer-motion";
import { useEffect, useRef } from "react";

function AnimatedNumber({ value }) {
  const nodeRef = useRef(null);

  useEffect(() => {
    const node = nodeRef.current;
    if (node) {
      if (typeof value === "number") {
        const controls = animate(0, value, {
          duration: 1.5,
          ease: "easeOut",
          onUpdate(val) {
            node.textContent = Math.round(val).toString();
          },
        });
        return () => controls.stop();
      } else {
        node.textContent = value;
      }
    }
  }, [value]);

  return <span ref={nodeRef} />;
}

export default function StatCard({ title, value, glow, icon }) {
  const glowColors = {
    blue: "neon-glow-blue border-blue-500/20",
    purple: "neon-glow-purple border-purple-500/20",
    red: "neon-glow-red border-red-500/20",
    green: "shadow-[0_0_15px_rgba(34,197,94,0.5)] border-green-500/20",
    yellow: "shadow-[0_0_15px_rgba(234,179,8,0.5)] border-yellow-500/20",
    default: "border-white/10 shadow-lg",
  };

  const textColors = {
    blue: "text-blue-400",
    purple: "text-purple-400",
    red: "text-red-400",
    green: "text-green-400",
    yellow: "text-yellow-400",
    default: "text-white",
  };

  const colorClass = glowColors[glow] || glowColors.default;
  const textColor = textColors[glow] || textColors.default;

  return (
    <motion.div
      whileHover={{ scale: 1.02, y: -2 }}
      className={`glass-card p-6 rounded-2xl relative overflow-hidden ${colorClass}`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-20 text-5xl">
        {icon}
      </div>
      
      <p className="text-gray-400 text-sm font-medium mb-1 relative z-10">{title}</p>
      <h2 className={`text-4xl font-bold relative z-10 ${textColor}`}>
        <AnimatedNumber value={value} />
      </h2>
    </motion.div>
  );
}
