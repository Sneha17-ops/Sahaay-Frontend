"use client";

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useUser, SignedIn, SignedOut } from "@clerk/nextjs";
import { useRouter } from "next/navigation";
import Link from "next/link";
import LoginModal from "@/components/LoginModal";

const developers = [
  { name: "Sneha Singh", role: "Frontend Developer", avatar: "from-pink-400 to-rose-600", icon: "💻", github: "#" },
  { name: "Nikhil Nayak", role: "Backend Developer", avatar: "from-blue-400 to-indigo-600", icon: "⚙️", github: "#" },
  { name: "Subhadeep Roy", role: "AI & ML Engineer", avatar: "from-purple-400 to-violet-600", icon: "🧠", github: "#" },
];

const features = [
  { icon: "📍", title: "Live Tracking", desc: "Real-time GPS tracking of all emergency vehicles on an interactive dark map.", color: "blue" },
  { icon: "🧠", title: "AI Dispatch", desc: "Intelligent algorithms automatically assign the optimal unit based on proximity and availability.", color: "purple" },
  { icon: "📊", title: "Analytics", desc: "Deep insights into response times, peak zones, and system efficiency.", color: "cyan" },
  { icon: "🤝", title: "Multi-Agency", desc: "Seamlessly coordinate across police, fire, and medical agencies in one unified grid.", color: "green" },
  { icon: "🚨", title: "Smart Alerts", desc: "Instant push alerts and in-app notifications for critical emergency events.", color: "red" },
  { icon: "🗺️", title: "Route Engine", desc: "Automatic optimal route calculation with live traffic and ETA displays.", color: "amber" },
];

function AnimatedCounter({ target, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const end = parseInt(target.replace(/[^0-9]/g, ""), 10);
    if (start === end) return;
    const duration = 2000;
    const step = Math.ceil(end / (duration / 16));
    const timer = setInterval(() => {
      start = Math.min(start + step, end);
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count.toLocaleString()}{suffix}
    </span>
  );
}

const glowMap = {
  blue: "hover:shadow-[0_0_30px_rgba(59,130,246,0.3)] hover:border-blue-500/40",
  purple: "hover:shadow-[0_0_30px_rgba(168,85,247,0.3)] hover:border-purple-500/40",
  cyan: "hover:shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:border-cyan-500/40",
  green: "hover:shadow-[0_0_30px_rgba(34,197,94,0.3)] hover:border-green-500/40",
  red: "hover:shadow-[0_0_30px_rgba(239,68,68,0.3)] hover:border-red-500/40",
  amber: "hover:shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:border-amber-500/40",
};

const iconColor = {
  blue: "text-blue-400", purple: "text-purple-400", cyan: "text-cyan-400",
  green: "text-green-400", red: "text-red-400", amber: "text-amber-400",
};

export default function Home() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [loginOpen, setLoginOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { isSignedIn, isLoaded } = useUser();
  const router = useRouter();

  useEffect(() => {
    const move = (e) => setMouse({ x: e.clientX, y: e.clientY });
    const scroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("mousemove", move);
    window.addEventListener("scroll", scroll);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("scroll", scroll);
    };
  }, []);

  useEffect(() => {
    if (isLoaded && isSignedIn) {
      setLoginOpen(false);
    }
  }, [isSignedIn, isLoaded]);

  const handleUserLogin = () => {
    if (isSignedIn) router.push("/dashboard");
    else setLoginOpen(true);
  };

  const handleAdminLogin = () => {
    if (isSignedIn) router.push("/admin");
    else setLoginOpen(true);
  };

  return (
    <main className="bg-[#020617] text-white min-h-screen overflow-x-hidden relative">
      {/* CURSOR GLOW */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300"
        style={{ background: `radial-gradient(circle at ${mouse.x}px ${mouse.y}px, rgba(59,130,246,0.07), transparent 500px)` }}
      />

      {/* AMBIENT BLOBS */}
      <div className="fixed top-1/4 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 -right-32 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      {/* ═══ NAVBAR ═══ */}
      <nav className={`fixed top-4 left-1/2 -translate-x-1/2 w-[92%] max-w-6xl z-50 transition-all duration-500 rounded-full px-6 py-3 flex justify-between items-center ${
        scrolled
          ? "bg-[#020617]/80 backdrop-blur-2xl border border-white/15 shadow-[0_4px_30px_rgba(0,0,0,0.4)]"
          : "bg-white/5 backdrop-blur-xl border border-white/10 shadow-lg"
      }`}>
        <div className="flex items-center gap-3">
          <img
            src="/assets/images/3D Sahaay logo with shield emblem.png"
            className="w-9 h-9 object-contain drop-shadow-[0_0_12px_rgba(59,130,246,0.6)]"
            alt="Sahaay Logo"
          />
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
            Sahaay
          </span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/" className="text-gray-300 hover:text-blue-400 transition-colors">Home</Link>
          <Link href="/about" className="text-gray-300 hover:text-blue-400 transition-colors">About</Link>
          <a href="#features" className="text-gray-300 hover:text-blue-400 transition-colors">Features</a>
          <a href="#contact" className="text-gray-300 hover:text-blue-400 transition-colors">Contact</a>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handleUserLogin}
            className="px-5 py-2 text-sm font-medium text-gray-200 hover:text-blue-400 transition-colors"
          >
            <SignedIn>Dashboard</SignedIn>
            <SignedOut>User Login</SignedOut>
          </button>
          <button
            onClick={handleAdminLogin}
            className="px-5 py-2 bg-white/5 hover:bg-white/10 border border-white/15 text-white rounded-full text-sm font-medium transition-all hover:border-red-500/40 hover:shadow-[0_0_15px_rgba(239,68,68,0.2)]"
          >
            Admin Login
          </button>
        </div>
      </nav>

      {/* ═══ HERO SECTION ═══ */}
      <section className="relative min-h-screen flex flex-col items-center justify-center text-center px-6">
        <div className="absolute inset-0 w-full h-full overflow-hidden">
          <video autoPlay loop muted playsInline className="absolute w-full h-full object-cover opacity-25 mix-blend-screen scale-105">
            <source src="/assets/images/bg1.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-[#020617]/70 via-transparent to-[#020617]" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/60 via-transparent to-[#020617]/60" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10 max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-300 text-sm font-medium"
          >
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
            AI-Powered Emergency Response Platform
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-tight mb-6 leading-[1.05]">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-blue-100 to-gray-300">
              Sahaay Emergency
            </span>
            <br />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400">
              Platform
            </span>
          </h1>

          <p className="mt-4 text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed">
            Real-time coordination. AI-powered dispatch. Instant deployment.
            <br className="hidden md:block" />
            Because in emergencies, every second dictates a lifetime.
          </p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            <button
              onClick={handleUserLogin}
              className="px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-semibold text-lg transition-all shadow-[0_0_25px_rgba(59,130,246,0.4)] hover:shadow-[0_0_40px_rgba(59,130,246,0.6)] hover:-translate-y-1"
            >
              Enter Dashboard
            </button>
            <a
              href="#features"
              className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/15 text-white rounded-full font-semibold text-lg transition-all hover:-translate-y-1"
            >
              Learn More
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-500 text-xs"
        >
          <span>Scroll to explore</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-5 h-5 flex items-center justify-center"
          >
            ↓
          </motion.div>
        </motion.div>
      </section>

      {/* ═══ LIVE STATS ═══ */}
      <section className="py-20 px-6 relative">
        <div className="absolute inset-0 bg-gradient-to-b from-[#020617] via-blue-950/10 to-[#020617] pointer-events-none" />
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Active Emergencies", value: "47", suffix: "", icon: "🚨", color: "red" },
              { label: "Vehicles Online", value: "312", suffix: "+", icon: "🚑", color: "blue" },
              { label: "Avg Response Time", value: "8", suffix: " min", icon: "⏱️", color: "purple" },
              { label: "Agencies Connected", value: "28", suffix: "", icon: "🤝", color: "green" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 text-center hover:bg-white/8 transition-all hover:border-white/20"
              >
                <div className="text-3xl mb-3">{stat.icon}</div>
                <div className="text-4xl font-extrabold text-white mb-1">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="text-sm text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ FEATURES ═══ */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full bg-purple-500/10 border border-purple-500/30 text-purple-300 text-sm font-medium"
            >
              Platform Capabilities
            </motion.div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Everything you need to{" "}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">
                save lives faster
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              A complete emergency response stack built for speed, intelligence, and scale.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ y: -6 }}
                className={`group bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-2xl transition-all duration-300 ${glowMap[f.color]}`}
              >
                <div className={`text-3xl mb-4 w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 group-hover:scale-110 transition-transform`}>
                  {f.icon}
                </div>
                <h3 className={`text-lg font-semibold mb-2 ${iconColor[f.color]}`}>{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ DEVELOPERS ═══ */}
      <section className="py-24 px-6 bg-[#040916]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Meet the Developers</h2>
            <p className="text-gray-400">The minds behind the Sahaay Emergency Platform.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {developers.map((dev, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 }}
                whileHover={{ scale: 1.04, y: -8 }}
                className="relative group bg-white/5 backdrop-blur-xl border border-white/10 p-8 rounded-3xl shadow-xl flex flex-col items-center text-center transition-all hover:border-blue-500/30 hover:shadow-[0_0_40px_rgba(59,130,246,0.2)] overflow-hidden"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className={`relative w-24 h-24 rounded-full bg-gradient-to-br ${dev.avatar} mb-6 shadow-lg flex items-center justify-center text-3xl font-bold`}>
                  {dev.name.charAt(0)}
                  <div className="absolute inset-0 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{dev.name}</h3>
                <p className="text-blue-400 font-medium text-sm mb-4">{dev.role}</p>
                <div className="flex gap-3 mt-auto">
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs text-gray-400">
                    {dev.icon} {dev.role.split(" ")[0]}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ CONTACT ═══ */}
      <section id="contact" className="py-24 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4">Get in Touch</h2>
          <p className="text-gray-400 mb-10">Have questions about deploying Sahaay for your agency? We're here to help.</p>
          <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all"
            />
            <textarea
              placeholder="Your message..."
              rows={4}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/30 transition-all resize-none"
            />
            <button className="w-full py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-semibold transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]">
              Send Message
            </button>
          </div>
        </div>
      </section>

      {/* ═══ FOOTER ═══ */}
      <footer className="relative z-10 border-t border-white/10 bg-[#020617]/80 backdrop-blur-lg pt-16 pb-8">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img src="/assets/images/3D Sahaay logo with shield emblem.png" className="w-8 h-8" alt="Logo" />
              <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-purple-400">Sahaay</span>
            </div>
            <p className="text-gray-400 max-w-sm text-sm leading-relaxed">
              Next-generation AI-powered emergency response coordination platform. Saving lives with intelligent speed.
            </p>
            <div className="mt-6 flex gap-3">
              {["Twitter", "GitHub", "LinkedIn"].map(s => (
                <a key={s} href="#" className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-white/10 transition-colors">{s}</a>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Product</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><a href="#features" className="hover:text-blue-400 transition-colors">Features</a></li>
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Security</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Agencies</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Company</h3>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li><Link href="/about" className="hover:text-blue-400 transition-colors">About Us</Link></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Careers</a></li>
              <li><a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a></li>
              <li><a href="#" className="hover:text-blue-400 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">© {new Date().getFullYear()} Sahaay Emergency Platform. All rights reserved.</p>
          <p className="text-gray-600 text-xs">Built with ❤️ by Sneha, Nikhil & Subhadeep</p>
        </div>
      </footer>

      {/* LOGIN MODAL */}
      <LoginModal isOpen={loginOpen} onClose={() => setLoginOpen(false)} />
    </main>
  );
}