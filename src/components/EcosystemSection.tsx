"use client";

import { motion } from "framer-motion";
import { ArrowRight, Coins, Wallet, Globe, Shield, Code2, MessageSquare } from "lucide-react";

const synergies = [
  {
    icon: Coins,
    project: "Zoniqx (#19)",
    type: "RWA Tokenization",
    synergy: "Their $25B RWA token pipeline needs a trading venue. We provide the OTC execution layer for institutional RWA trading.",
    color: "text-liquid-violet",
    bgColor: "bg-liquid-violet/10",
    borderColor: "border-liquid-violet/20",
  },
  {
    icon: Globe,
    project: "Asterizm (#13)",
    type: "Solana Bridge",
    synergy: "Cross-chain settlement for OTC trades via their Solana bridge. Their bridge connects, our infrastructure trades.",
    color: "text-liquid-cyan",
    bgColor: "bg-liquid-cyan/10",
    borderColor: "border-liquid-cyan/20",
  },
  {
    icon: Wallet,
    project: "PartyLayer (#9)",
    type: "Wallet SDK",
    synergy: "Their wallet SDK (5 wallets) integrates with our trading platform. Users connect wallets, execute DeFi operations.",
    color: "text-liquid-blue",
    bgColor: "bg-liquid-blue/10",
    borderColor: "border-liquid-blue/20",
  },
  {
    icon: MessageSquare,
    project: "Splyce (#12)",
    type: "DeFi Protocol",
    synergy: "Cross-protocol DeFi composability on Canton. Their yield strategies plug into our matching engine and liquidity pools.",
    color: "text-liquid-emerald",
    bgColor: "bg-liquid-emerald/10",
    borderColor: "border-liquid-emerald/20",
  },
  {
    icon: Shield,
    project: "CARA (#3)",
    type: "Compliance",
    synergy: "Their compliance framework validates our OTC trades. Pluggable compliance layer for multi-jurisdiction trading.",
    color: "text-warm-amber",
    bgColor: "bg-warm-amber/10",
    borderColor: "border-warm-amber/20",
  },
  {
    icon: Code2,
    project: "Nexus (#15)",
    type: "React SDK",
    synergy: "Their TypeScript/React bindings complement our Rust SDK. Frontend dApps use Nexus, backend uses canton-sdk.",
    color: "text-warm-coral",
    bgColor: "bg-warm-coral/10",
    borderColor: "border-warm-coral/20",
  },
];

const sdkComparison = [
  { project: "DevKit (#18)", lang: "CLI Tools", focus: "Developer tooling and scaffolding" },
  { project: "Nexus (#15)", lang: "TypeScript", focus: "React/frontend bindings" },
  { project: "Canton Layer (Us)", lang: "Rust", focus: "Production SDK + DeFi infrastructure", highlight: true },
];

export default function EcosystemSection() {
  return (
    <section id="ecosystem" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-violet/80 mb-4 block">
            Ecosystem Fit
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            The Missing <span className="gradient-text">Infrastructure Layer</span>
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            20+ grant projects are building the roads, wallets, and guardrails of Canton.
            But <span className="text-white font-medium">nobody is building the engine</span>.
            We are the execution layer — where assets actually move, match, and settle.
          </p>
        </motion.div>

        {/* Synergy cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {synergies.map((item, i) => (
            <motion.div
              key={item.project}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card glass-card-hover p-6"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className={`w-9 h-9 rounded-lg ${item.bgColor} border ${item.borderColor} flex items-center justify-center`}>
                  <item.icon size={16} className={item.color} />
                </div>
                <div>
                  <div className={`text-xs font-semibold ${item.color}`}>{item.project}</div>
                  <div className="text-[10px] text-white/30">{item.type}</div>
                </div>
              </div>
              <p className="text-xs text-white/50 leading-relaxed">{item.synergy}</p>
            </motion.div>
          ))}
        </div>

        {/* SDK Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 mb-8"
        >
          <h3 className="font-semibold text-center mb-6">Canton SDK Landscape</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {sdkComparison.map((item) => (
              <div
                key={item.project}
                className={`p-5 rounded-xl border text-center ${
                  item.highlight
                    ? "border-liquid-violet/40 bg-liquid-violet/5 ring-1 ring-liquid-violet/20"
                    : "border-white/5 bg-white/[0.02]"
                }`}
              >
                <div className={`text-sm font-semibold mb-1 ${item.highlight ? "gradient-text" : "text-white/70"}`}>
                  {item.project}
                </div>
                <div className={`text-lg font-bold mb-2 ${item.highlight ? "text-liquid-cyan" : "text-white/50"}`}>
                  {item.lang}
                </div>
                <div className="text-[10px] text-white/40">{item.focus}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Key insight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="prismatic-glass p-8 text-center"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <ArrowRight size={16} className="text-liquid-violet" />
            <span className="text-xs uppercase tracking-widest text-white/40">Unique Position</span>
          </div>
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Out of <span className="text-white font-medium">20+ Canton grant proposals</span>,
            there are 4 bridge projects, 4 security tools, 3 wallets, 2 RWA platforms — but{" "}
            <span className="text-liquid-cyan font-medium">zero DeFi infrastructure</span>.
            We fill the only gap in the ecosystem.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
