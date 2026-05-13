"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "Hello! I am your Sahaay AI Assistant. Do you have any emergency questions?" }
  ]);
  const [input, setInput] = useState("");

  const handleSend = (text) => {
    const userMsg = text || input;
    if (!userMsg.trim()) return;

    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");

    // Predefined AI logic
    setTimeout(() => {
      let reply = "I'm monitoring the situation. Please stand by.";
      const lower = userMsg.toLowerCase();
      if (lower.includes("first aid") || lower.includes("bleeding")) {
        reply = "Apply firm pressure to the wound with a clean cloth. Elevate the injury if possible.";
      } else if (lower.includes("fire")) {
        reply = "Evacuate the building immediately using the stairs. Do not use elevators. Call 911 when safe.";
      } else if (lower.includes("choking")) {
        reply = "Stand behind them, wrap your arms around their waist, and perform abdominal thrusts (Heimlich maneuver).";
      } else if (lower.includes("cpr") || lower.includes("heart")) {
        reply = "Push hard and fast in the center of the chest (100-120 compressions per minute). Use an AED if available.";
      }

      setMessages(prev => [...prev, { role: "assistant", text: reply }]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-[3000]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="mb-4 w-80 bg-white/10 backdrop-blur-2xl border border-white/20 rounded-2xl shadow-[0_0_30px_rgba(59,130,246,0.3)] overflow-hidden flex flex-col"
          >
            <div className="bg-blue-600/20 p-4 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <span className="text-xl">🤖</span>
                <h3 className="font-semibold text-white">Sahaay AI Assistant</h3>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors">
                ✕
              </button>
            </div>
            
            <div className="h-80 p-4 overflow-y-auto flex flex-col gap-3 no-scrollbar">
              {messages.map((m, i) => (
                <motion.div
                  initial={{ opacity: 0, x: m.role === "user" ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  key={i}
                  className={`max-w-[85%] p-3 rounded-xl text-sm ${
                    m.role === "user" 
                      ? "bg-blue-600 text-white self-end rounded-br-sm" 
                      : "bg-white/10 text-gray-200 self-start rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </motion.div>
              ))}
            </div>

            <div className="p-3 border-t border-white/10">
              <div className="flex gap-2 mb-2 overflow-x-auto no-scrollbar pb-1">
                {["First Aid", "Fire Safety", "CPR Guide"].map(q => (
                  <button 
                    key={q} 
                    onClick={() => handleSend(q)}
                    className="whitespace-nowrap px-3 py-1 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full text-xs text-blue-300 transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
              <form onSubmit={(e) => { e.preventDefault(); handleSend(); }} className="flex gap-2">
                <input 
                  type="text" 
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
                />
                <button 
                  type="submit"
                  className="bg-blue-600 hover:bg-blue-500 text-white rounded-lg px-3 py-2 text-sm transition-all shadow-[0_0_10px_rgba(59,130,246,0.3)]"
                >
                  ➤
                </button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.6)] text-2xl border-2 border-white/20 z-50 float-right"
      >
        💬
      </motion.button>
    </div>
  );
}
