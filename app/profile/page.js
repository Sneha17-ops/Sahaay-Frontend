"use client";

import { useUser } from "@clerk/nextjs";
import { motion } from "framer-motion";
import AppLayout from "@/components/AppLayout";
import { useState } from "react";

export default function ProfilePage() {
  const { user, isLoaded } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  
  // Local state for edits
  const [formData, setFormData] = useState({
    firstName: user?.firstName || "System",
    lastName: user?.lastName || "Admin",
    phone: user?.primaryPhoneNumber?.phoneNumber || "+1 234 567 8900",
    department: "Emergency Dispatch",
  });

  const [contacts, setContacts] = useState([
    { name: "John Doe", relation: "Supervisor", phone: "111-222-3333" },
    { name: "Jane Smith", relation: "Backup Lead", phone: "444-555-6666" }
  ]);

  if (!isLoaded) {
    return (
      <AppLayout>
        <div className="flex flex-col items-center justify-center h-[calc(100vh-80px)]">
          <div className="w-12 h-12 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin mb-4" />
          <div className="text-gray-400 font-medium">Loading profile...</div>
        </div>
      </AppLayout>
    );
  }

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto h-[calc(100vh-80px)] flex flex-col">
        {/* 🔷 HEADER */}
        <div className="mb-8 shrink-0 flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
              Operator Profile
            </h1>
            <p className="text-gray-400">Authenticated system access details</p>
          </div>
          <button 
            onClick={() => setIsEditing(!isEditing)}
            className={`px-6 py-2 rounded-xl font-medium transition-colors border ${isEditing ? 'bg-green-600/20 text-green-400 border-green-500/50' : 'bg-white/5 text-gray-300 border-white/10 hover:bg-white/10'}`}
          >
            {isEditing ? "Save Changes" : "Edit Profile"}
          </button>
        </div>

        {/* 🧊 PROFILE CARDS */}
        <div className="flex-1 overflow-y-auto no-scrollbar space-y-6 pb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card rounded-2xl p-8 border border-white/10 hover:border-blue-500/30 transition-colors"
          >
            {/* 👤 TOP */}
            <div className="flex items-center gap-6 mb-8">
              <div className="relative shrink-0">
                <div className="absolute inset-0 bg-blue-500 rounded-full blur-md opacity-40 animate-pulse"></div>
                <img
                  src={user?.imageUrl || "/assets/images/3D Sahaay logo with shield emblem.png"}
                  className="relative w-24 h-24 rounded-full border-2 border-white/20 object-cover bg-[#020617]"
                  alt="Profile"
                />
              </div>

              <div>
                <h2 className="text-3xl font-bold mb-1 text-white">
                  {formData.firstName} {formData.lastName}
                </h2>
                <p className="text-blue-400 font-medium">
                  {user?.primaryEmailAddress?.emailAddress || "admin@sahaay.ai"}
                </p>

                <div className="flex items-center gap-2 mt-3">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-xs font-medium text-green-400 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                    Level 1 Access
                  </span>
                </div>
              </div>
            </div>

            {/* 📋 DETAILS */}
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { label: "First Name", key: "firstName" },
                { label: "Last Name", key: "lastName" },
                { label: "Phone Number", key: "phone" },
                { label: "Department", key: "department" }
              ].map(f => (
                <div key={f.key} className="bg-white/5 border border-white/10 rounded-xl p-4 transition-colors hover:bg-white/10">
                  <label className="text-xs text-gray-500 uppercase tracking-wider font-semibold block mb-1">{f.label}</label>
                  {isEditing ? (
                    <input 
                      type="text" 
                      value={formData[f.key]}
                      onChange={(e) => setFormData({...formData, [f.key]: e.target.value})}
                      className="w-full bg-black/20 border border-blue-500/50 rounded-lg px-3 py-1 text-white focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all"
                    />
                  ) : (
                    <p className="font-medium text-gray-200">{formData[f.key]}</p>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* EMERGENCY CONTACTS */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-card rounded-2xl p-6 border border-white/10 hover:border-red-500/30 transition-colors"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-semibold flex items-center gap-2 text-white">
                  🚨 Emergency Contacts
                </h3>
                {isEditing && (
                  <button className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded-lg transition-colors text-white">
                    + Add New
                  </button>
                )}
              </div>
              
              <div className="space-y-3">
                {contacts.map((c, i) => (
                  <div key={i} className="flex justify-between items-center bg-white/5 border border-white/10 p-3 rounded-xl">
                    <div>
                      <div className="font-medium text-white">{c.name}</div>
                      <div className="text-xs text-red-400">{c.relation}</div>
                    </div>
                    <div className="text-sm font-mono text-gray-300 bg-black/20 px-3 py-1 rounded-lg">
                      {c.phone}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 📊 ACTIVITY */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass-card rounded-2xl p-6 border border-white/10 hover:border-green-500/30 transition-colors flex flex-col"
            >
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 text-white">
                📊 Operational Stats
              </h3>
              <div className="grid grid-cols-2 gap-4 flex-1">
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex flex-col justify-center items-center">
                  <p className="text-gray-400 text-xs mb-1">Incidents Handled</p>
                  <h2 className="text-3xl font-bold text-yellow-400 neon-glow-yellow">142</h2>
                </div>
                <div className="p-4 bg-white/5 border border-white/10 rounded-xl flex flex-col justify-center items-center">
                  <p className="text-gray-400 text-xs mb-1">Avg Resolution</p>
                  <h2 className="text-3xl font-bold text-green-400 shadow-[0_0_15px_rgba(34,197,94,0.5)]">14m</h2>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}