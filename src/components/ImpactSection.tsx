"use client";

import { motion } from "framer-motion";
import { BookOpen, Code, Server as ServerIcon, FileText, Zap, Network, Package } from "lucide-react";

const openSourceItems = [
  {
    icon: Code,
    title: "Open-Source DAML Templates",
    text: "10 DAML templates validated on DevNet, expanding to 17 with Dark Pool, AMM, and Matching Engine — all released as open-source reference for the Canton ecosystem.",
  },
  {
    icon: Package,
    title: "Rust SDK for Integrators",
    text: "Modular crate-based SDK enabling any developer to integrate with Canton Network without DAML expertise.",
  },
  {
    icon: ServerIcon,
    title: "Reference Deployment",
    text: "Complete DevNet deployment as a reference architecture for building on Canton Network.",
  },
  {
    icon: BookOpen,
    title: "Developer Documentation",
    text: "Comprehensive tutorials, API docs, and code examples to onboard new Canton developers.",
  },
];

const cipCompliance = [
  { cip: "CIP-0056", title: "Token Standard", text: "All primitives accept CIP-0056 tokens" },
  { cip: "CIP-0047", title: "Activity Markers", text: "Trade events for Featured App tracking" },
  { cip: "CIP-0082", title: "Governance", text: "Open-source, Foundation can fork/maintain" },
  { cip: "CIP-0100", title: "Metadata", text: "On-chain governance metadata standard" },
  { cip: "CIP-0103", title: "Wallet Standard", text: "SDK integrates with compliant wallets" },
];

const ecosystemImpact = [
  {
    icon: Zap,
    label: "Accelerate Development",
    text: "Reusable DAML templates and Rust SDK reduce Canton development time significantly.",
  },
  {
    icon: Network,
    label: "Reference Implementation",
    text: "First DeFi reference implementation for the entire Canton ecosystem.",
  },
  {
    icon: FileText,
    label: "Lower Barrier to Entry",
    text: "Rust SDK lets developers build on Canton without deep DAML knowledge.",
  },
];

export default function ImpactSection() {
  return (
    <section id="impact" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-emerald/80 mb-4 block">
            Public Good
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Building <span className="gradient-text">Public Good</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Everything we build is designed to be open-sourced and shared
            with the Canton community.
          </p>
        </motion.div>

        {/* What we open source */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {openSourceItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-7 flex gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-liquid-emerald/10 border border-liquid-emerald/20 flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-liquid-emerald" />
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-2">{item.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CIP Compliance */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 mb-12"
        >
          <h3 className="font-semibold text-center mb-6">CIP Compliance</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {cipCompliance.map((item) => (
              <div key={item.cip} className="text-center">
                <div className="text-sm font-mono font-bold gradient-text mb-1">{item.cip}</div>
                <div className="text-xs font-medium text-white/70 mb-1">{item.title}</div>
                <div className="text-[10px] text-white/40">{item.text}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Ecosystem impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="prismatic-glass p-10"
        >
          <h3 className="font-semibold text-center mb-8">Ecosystem Impact</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {ecosystemImpact.map((item) => (
              <div key={item.label} className="text-center">
                <div className="w-12 h-12 rounded-2xl bg-liquid-violet/10 border border-liquid-violet/20 flex items-center justify-center mx-auto mb-4">
                  <item.icon size={20} className="text-liquid-violet" />
                </div>
                <h4 className="text-sm font-medium mb-2">{item.label}</h4>
                <p className="text-xs text-white/45 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
