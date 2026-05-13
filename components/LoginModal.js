"use client";

import { motion, AnimatePresence } from "framer-motion";
import { SignIn } from "@clerk/nextjs";
import { useState } from "react";

export default function LoginModal({ isOpen, onClose }) {
  const [role, setRole] = useState(null); // 'user' | 'admin'

  const handleRoleSelect = (selectedRole) => {
    if (typeof window !== "undefined") {
      localStorage.setItem("sahaay_login_role", selectedRole);
    }
    setRole(selectedRole);
  };

  const handleClose = () => {
    setRole(null);
    onClose();
  };

  if (!isOpen) return null;

  const redirectUrl = role === "admin" ? "/admin" : "/dashboard";
  const accentColor = role === "admin" ? "#ef4444" : "#3b82f6";
  const accentGlow = role === "admin"
    ? "shadow-[0_0_40px_rgba(239,68,68,0.2)] border-red-500/20"
    : "shadow-[0_0_40px_rgba(59,130,246,0.2)] border-blue-500/20";

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[2000] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-[#020617]/85 backdrop-blur-xl"
        />

        {/* Modal */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 24 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.92, opacity: 0, y: 12 }}
          transition={{ type: "spring", stiffness: 260, damping: 24 }}
          className={`relative w-full max-w-md rounded-3xl overflow-hidden border bg-slate-950/95 p-8 ${role ? accentGlow : "border-white/15 shadow-[0_0_50px_rgba(0,0,0,0.5)]"}`}
        >
          {/* Gradient blob */}
          <div className="pointer-events-none absolute inset-0">
            <div className={`absolute -top-16 -right-16 w-64 h-64 rounded-full blur-3xl opacity-20 ${
              role === "admin" ? "bg-red-500" : "bg-blue-500"
            }`} />
            <div className="absolute -bottom-16 -left-16 w-64 h-64 rounded-full blur-3xl opacity-10 bg-purple-500" />
          </div>

          {/* Close */}
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-gray-400 hover:text-white transition-all z-10"
          >
            ✕
          </button>

          <div className="relative z-10">
            {!role ? (
              /* ROLE SELECTION */
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-3xl shadow-[0_0_20px_rgba(59,130,246,0.4)]">
                  🛡️
                </div>
                <h2 className="text-2xl font-bold text-white mb-1">Welcome to Sahaay</h2>
                <p className="text-gray-400 text-sm mb-8">Select your portal to continue</p>

                <div className="space-y-3">
                  <button
                    onClick={() => handleRoleSelect("user")}
                    className="w-full group relative overflow-hidden bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 transition-all hover:border-blue-500/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.25)] text-left"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="w-11 h-11 rounded-xl bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-xl flex-shrink-0">👤</span>
                    <div>
                      <p className="font-semibold text-white">User Portal</p>
                      <p className="text-xs text-gray-400">Report emergencies, track vehicles, view incidents</p>
                    </div>
                    <span className="ml-auto text-gray-500 group-hover:text-blue-400 transition-colors">→</span>
                  </button>

                  <button
                    onClick={() => handleRoleSelect("admin")}
                    className="w-full group relative overflow-hidden bg-white/5 border border-white/10 p-4 rounded-2xl flex items-center gap-4 transition-all hover:border-red-500/50 hover:shadow-[0_0_20px_rgba(239,68,68,0.25)] text-left"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-red-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    <span className="w-11 h-11 rounded-xl bg-red-500/20 border border-red-500/30 flex items-center justify-center text-xl flex-shrink-0">🛡️</span>
                    <div>
                      <p className="font-semibold text-white">Admin Command Center</p>
                      <p className="text-xs text-gray-400">Manage dispatch, vehicles, agencies & analytics</p>
                    </div>
                    <span className="ml-auto text-gray-500 group-hover:text-red-400 transition-colors">→</span>
                  </button>
                </div>
              </div>
            ) : (
              /* CLERK SIGN-IN */
              <div>
                <button
                  onClick={() => setRole(null)}
                  className="mb-4 text-xs text-gray-400 hover:text-white flex items-center gap-1.5 transition-colors"
                >
                  ← Back
                </button>
                <div className="text-center mb-6">
                  <span className="text-3xl">{role === "admin" ? "🛡️" : "👤"}</span>
                  <h2 className="text-xl font-bold text-white mt-2 mb-0.5">
                    {role === "admin" ? "Admin Login" : "User Login"}
                  </h2>
                  <p className="text-xs text-gray-400">Sign in to continue to {role === "admin" ? "Command Center" : "Dashboard"}</p>
                </div>
                <SignIn
                  routing="hash"
                  afterSignInUrl={redirectUrl}
                  signInForceRedirectUrl={redirectUrl}
                  appearance={{
                    variables: {
                      colorPrimary: accentColor,
                      colorBackground: "transparent",
                      colorText: "#ffffff",
                      colorTextSecondary: "#9ca3af",
                      colorInputBackground: "rgba(255,255,255,0.05)",
                      colorInputBorder: "rgba(255,255,255,0.1)",
                    },
                    elements: {
                      card: "bg-transparent shadow-none p-0 w-full",
                      headerTitle: "hidden",
                      headerSubtitle: "hidden",
                      socialButtonsBlockButton: "bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all",
                      dividerLine: "bg-white/10",
                      formFieldLabel: "text-gray-300 text-sm",
                      formFieldInput: "bg-white/5 border border-white/10 text-white rounded-xl px-4 py-3 focus:ring-2 transition-all",
                      formButtonPrimary: `text-white rounded-xl py-3 font-semibold transition-all ${
                        role === "admin"
                          ? "bg-red-600 hover:bg-red-500 shadow-[0_0_15px_rgba(239,68,68,0.4)]"
                          : "bg-blue-600 hover:bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.4)]"
                      }`,
                      footerActionText: "text-gray-400 text-xs",
                      footerActionLink: "text-blue-400 hover:text-blue-300 text-xs",
                    },
                  }}
                />
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}