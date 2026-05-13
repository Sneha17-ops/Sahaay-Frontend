"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { useUser, SignedIn, SignedOut } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import LoginModal from "@/components/LoginModal";

const developers = [
  { name: "Sneha Singh", role: "Frontend Developer", icon: "💻", gradient: "from-pink-500 to-rose-600", bg: "from-pink-500/10 to-rose-600/10", border: "border-pink-500/20" },
  { name: "Nikhil Nayak", role: "Backend Developer", icon: "⚙️", gradient: "from-blue-500 to-indigo-600", bg: "from-blue-500/10 to-indigo-600/10", border: "border-blue-500/20" },
  { name: "Subhadeep Roy", role: "AI & ML Engineer", icon: "🧠", gradient: "from-purple-500 to-violet-600", bg: "from-purple-500/10 to-violet-600/10", border: "border-purple-500/20" },
];

const steps = [
  { step: "01", title: "Emergency Reported", desc: "Citizen triggers an alert via the platform with auto-detected location.", icon: "📱" },
  { step: "02", title: "AI Assigns Unit", desc: "Algorithm selects the nearest available vehicle based on real-time data.", icon: "🧠" },
  { step: "03", title: "Live Tracking", desc: "Both the dispatcher and citizen can track the vehicle's route and ETA.", icon: "📍" },
  { step: "04", title: "Incident Resolved", desc: "Unit marks the incident resolved; analytics are updated automatically.", icon: "✅" },
];

const coreFeatures = [
  { title: "Live Vehicle Tracking", icon: "📍", desc: "Monitor all emergency vehicles in real time on interactive dark maps." },
  { title: "AI-Powered Dispatch", icon: "🧠", desc: "Intelligent algorithms assign the optimal unit using Haversine distance calculations." },
  { title: "Multi-Agency Coordination", icon: "🤝", desc: "Unify police, fire, and medical agencies on a single command grid." },
  { title: "Smart Alerts", icon: "🚨", desc: "Push notifications and in-app alerts ensure no incident is missed." },
  { title: "Analytics Dashboard", icon: "📊", desc: "Deep insights into response times, peak zones, and system efficiency." },
  { title: "Route Engine", icon: "🗺️", desc: "Automatic optimal route calculation with live ETA displays." },
];

function FadeIn({ children, delay = 0, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  const [loginOpen, setLoginOpen] = useState(false);
  const { isSignedIn } = useUser();
  const router = useRouter();

  return (
    <main className="bg-[#020617] text-white min-h-screen overflow-x-hidden">
      {/* AMBIENT */}
      <div className="fixed top-0 left-0 w-[600px] h-[600px] blob bg-blue-600 -translate-x-1/2 -translate-y-1/2" />
      <div className="fixed bottom-0 right-0 w-[500px] h-[500px] blob bg-purple-600 translate-x-1/3 translate-y-1/3" />

      {/* NAVBAR */}
      <nav className="fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 bg-white/5 backdrop-blur-2xl border border-white/10 rounded-full px-6 py-3 flex justify-between items-center shadow-lg">
        <Link href="/" className="flex items-center gap-3">
          <img src="/assets/images/3D Sahaay logo with shield emblem.png" className="w-9 h-9 object-contain drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]" alt="Logo" />
          <span className="text-xl font-bold gradient-text">Sahaay</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-gray-300 hover:text-blue-400 transition-colors">Home</Link>
          <Link href="/about" className="text-blue-400 font-semibold">About</Link>
          <a href="/#features" className="text-gray-300 hover:text-blue-400 transition-colors">Features</a>
          <a href="/#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => isSignedIn ? router.push("/dashboard") : setLoginOpen(true)}
            className="text-sm text-gray-300 hover:text-blue-400 transition-colors"
          >
            <SignedIn>Dashboard</SignedIn>
            <SignedOut>User Login</SignedOut>
          </button>
          <button
            onClick={() => isSignedIn ? router.push("/admin") : setLoginOpen(true)}
            className="px-5 py-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white rounded-full text-sm font-medium transition-all hover:border-red-500/40"
          >
            Admin
          </button>
        </div>
      </nav>

      {/* HERO */}
      <section className="relative pt-40 pb-28 px-6 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/15 via-transparent to-[#020617] pointer-events-none" />
        <FadeIn className="relative z-10 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            About the Platform
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-300">
              About Sahaay
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            A next-generation AI emergency system designed to eliminate response delays and unify multi-agency operations across India.
          </p>
        </FadeIn>
      </section>

      {/* WHAT IS SAHAAY */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">What is <span className="gradient-text">Sahaay?</span></h2>
            <p className="text-gray-400 max-w-xl mx-auto">The word "Sahaay" means "help" in Sanskrit. We built a platform that lives up to that name.</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Real-time coordination", color: "blue", desc: "Seamlessly connect operators, dispatchers, and field units on a single unified grid — instantly and with zero latency." },
              { title: "AI-powered dispatch", color: "purple", desc: "Intelligent algorithms determine the optimal unit to respond based on proximity, traffic conditions, and severity score." },
              { title: "Smart vehicle tracking", color: "cyan", desc: "Monitor all emergency vehicles on a live interactive map with automated ETA calculations and route visualizations." },
              { title: "Data-driven decisions", color: "rose", desc: "Comprehensive analytics provide deep insights into response times, peak zones, and overall system efficiency." },
            ].map((item, i) => {
              const colors = { blue: "text-blue-400 border-blue-500/20 hover:border-blue-500/40 hover:shadow-[0_0_25px_rgba(59,130,246,0.15)]", purple: "text-purple-400 border-purple-500/20 hover:border-purple-500/40 hover:shadow-[0_0_25px_rgba(168,85,247,0.15)]", cyan: "text-cyan-400 border-cyan-500/20 hover:border-cyan-500/40 hover:shadow-[0_0_25px_rgba(6,182,212,0.15)]", rose: "text-rose-400 border-rose-500/20 hover:border-rose-500/40 hover:shadow-[0_0_25px_rgba(244,63,94,0.15)]" };
              return (
                <FadeIn key={i} delay={i * 0.1}>
                  <div className={`bg-white/5 backdrop-blur-xl border p-8 rounded-2xl h-full transition-all duration-300 ${colors[item.color]}`}>
                    <h3 className={`text-xl font-semibold mb-3 ${colors[item.color].split(" ")[0]}`}>{item.title}</h3>
                    <p className="text-gray-400 leading-relaxed">{item.desc}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 px-6 bg-[#060c1f]">
        <div className="max-w-5xl mx-auto">
          <FadeIn className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It <span className="gradient-text">Works</span></h2>
            <p className="text-gray-400">From alert to resolution in four intelligent steps.</p>
          </FadeIn>
          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-10 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-blue-500/0 via-blue-500/50 to-blue-500/0" />
            <div className="grid md:grid-cols-4 gap-8">
              {steps.map((s, i) => (
                <FadeIn key={i} delay={i * 0.12} className="flex flex-col items-center text-center">
                  <div className="relative mb-6">
                    <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-600/20 to-purple-600/20 border border-blue-500/30 flex flex-col items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.2)]">
                      <span className="text-2xl">{s.icon}</span>
                      <span className="text-xs font-bold text-blue-400 mt-1">{s.step}</span>
                    </div>
                  </div>
                  <h3 className="text-base font-semibold mb-2 text-white">{s.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{s.desc}</p>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE FEATURES */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Core <span className="gradient-text">Features</span></h2>
            <p className="text-gray-400">Every tool you need to respond faster and smarter.</p>
          </FadeIn>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {coreFeatures.map((f, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <motion.div whileHover={{ y: -5 }}
                  className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl h-full hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300"
                >
                  <span className="text-3xl mb-4 block">{f.icon}</span>
                  <h3 className="font-semibold text-white mb-2">{f.title}</h3>
                  <p className="text-sm text-gray-400 leading-relaxed">{f.desc}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* AI EXPLANATION */}
      <section className="py-20 px-6 bg-[#060c1f]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 mb-4 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-xs font-medium">
                🧠 AI Technology
              </div>
              <h2 className="text-4xl font-bold mb-6">AI-Powered Emergency Response</h2>
              <p className="text-gray-400 leading-relaxed mb-6">
                Our dispatch engine uses the <span className="text-blue-400 font-medium">Haversine formula</span> to calculate real-time distances between incidents and available vehicles, factoring in traffic delays and vehicle type to select the optimal responder.
              </p>
              <ul className="space-y-3">
                {["Nearest vehicle selection using geospatial math", "ETA calculation with traffic simulation", "Severity-weighted priority queuing", "Multi-agency coordination on one grid"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm text-gray-300">
                    <span className="w-5 h-5 rounded-full bg-blue-500/20 border border-blue-500/30 flex items-center justify-center text-blue-400 text-xs flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 font-mono text-sm space-y-3">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-500/60" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
                  <div className="w-3 h-3 rounded-full bg-green-500/60" />
                  <span className="text-gray-500 text-xs ml-2">AI Dispatch Engine</span>
                </div>
                <p className="text-gray-500">// Find nearest vehicle</p>
                <p><span className="text-blue-400">const</span> <span className="text-white">nearest</span> = <span className="text-purple-400">findNearest</span>(</p>
                <p className="pl-4 text-gray-300">incident.location,</p>
                <p className="pl-4 text-gray-300">availableVehicles</p>
                <p>);</p>
                <p className="text-gray-500">// Calculate ETA</p>
                <p><span className="text-blue-400">const</span> <span className="text-white">eta</span> = <span className="text-purple-400">calcETA</span>(</p>
                <p className="pl-4 text-gray-300">nearest.distKm, <span className="text-green-400">40</span> <span className="text-gray-500">// km/h</span></p>
                <p>);</p>
                <p className="text-gray-500">// Dispatch</p>
                <p><span className="text-purple-400">dispatch</span>(nearest, incident, eta);</p>
                <div className="mt-3 pt-3 border-t border-white/10 text-green-400 text-xs">
                  ✓ Vehicle dispatched in 0.3ms
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* DEVELOPERS */}
      <section className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <FadeIn className="text-center mb-14">
            <h2 className="text-4xl font-bold mb-4">Meet the <span className="gradient-text">Developers</span></h2>
            <p className="text-gray-400">The passionate engineers who built Sahaay from the ground up.</p>
          </FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {developers.map((dev, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <motion.div whileHover={{ y: -8, scale: 1.02 }}
                  className={`relative overflow-hidden bg-gradient-to-br ${dev.bg} backdrop-blur-xl border ${dev.border} p-8 rounded-3xl flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]`}
                >
                  <div className={`w-24 h-24 rounded-2xl bg-gradient-to-br ${dev.gradient} flex items-center justify-center text-4xl font-bold mb-5 shadow-lg`}>
                    {dev.name.charAt(0)}
                  </div>
                  <h3 className="text-xl font-bold text-white mb-1">{dev.name}</h3>
                  <p className="text-sm font-medium text-gray-400 mb-3">{dev.role}</p>
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">
                    {dev.icon} {dev.role.split(" ")[0]}
                  </span>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 px-6 bg-[#060c1f]">
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-8">
          <FadeIn>
            <div className="bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20 p-8 rounded-2xl h-full">
              <span className="text-3xl mb-4 block">🎯</span>
              <h3 className="text-2xl font-bold text-white mb-4">Our Mission</h3>
              <p className="text-gray-400 leading-relaxed">
                To eliminate preventable deaths caused by slow emergency response. We believe that technology can bridge the gap between the moment help is needed and the moment it arrives — and we are building exactly that.
              </p>
            </div>
          </FadeIn>
          <FadeIn delay={0.15}>
            <div className="bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20 p-8 rounded-2xl h-full">
              <span className="text-3xl mb-4 block">🔭</span>
              <h3 className="text-2xl font-bold text-white mb-4">Our Vision</h3>
              <p className="text-gray-400 leading-relaxed">
                A world where every emergency is met with an optimal, intelligent response — where agencies communicate seamlessly, vehicles are always tracked, and no second is wasted. Sahaay aims to be the backbone of emergency response infrastructure across India and beyond.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-[#020617]/80 backdrop-blur-lg pt-12 pb-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link href="/" className="flex items-center gap-3">
            <img src="/assets/images/3D Sahaay logo with shield emblem.png" className="w-7 h-7" alt="Logo" />
            <span className="font-bold gradient-text">Sahaay</span>
          </Link>
          <div className="flex gap-6 text-sm text-gray-400">
            <Link href="/" className="hover:text-blue-400 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-blue-400 transition-colors">About</Link>
            <Link href="/dashboard" className="hover:text-blue-400 transition-colors">Dashboard</Link>
          </div>
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Sahaay. All rights reserved.</p>
        </div>
      </footer>

      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </main>
  );
}