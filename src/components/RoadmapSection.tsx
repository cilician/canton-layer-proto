"use client";

import { motion } from "framer-motion";
import { Code2, Package, Rocket, Shield, Globe } from "lucide-react";

const milestones = [
  {
    id: "M1",
    icon: Code2,
    title: "DeFi DAML Primitives",
    timeline: "Weeks 1-4",
    budget: "200,000",
    deliverables: [
      "7 new DAML templates (MatchingEngine, LiquidityPool, PriceOracle, AtomicSwap, MultiPartySettlement, ComplianceGateway, DarkPool)",
      "25+ test scenarios via daml test",
      "DAR artifacts published to GitHub Releases",
    ],
    criteria: "All templates compile, pass tests, composable with existing primitives",
  },
  {
    id: "M2",
    icon: Package,
    title: "Rust SDK v1.0 + crates.io",
    timeline: "Weeks 5-8",
    budget: "243,000",
    deliverables: [
      "canton-sdk facade, canton-defi, canton-matching, canton-oracle crates",
      "CLI tool canton-cli for local development",
      "Published to crates.io + docs.rs documentation",
    ],
    criteria: "cargo add canton-sdk works, 30+ integration tests pass",
  },
  {
    id: "M3",
    icon: Rocket,
    title: "REST API v2 + Reference dApp",
    timeline: "Weeks 9-12",
    budget: "200,000",
    deliverables: [
      "20+ new DeFi endpoints + WebSocket streaming",
      "OpenAPI 3.1 specification auto-generated",
      "Real-time orderbook UI, pool dashboard, portfolio view",
    ],
    criteria: "E2E order\u2192match\u2192settle lifecycle on testnet",
  },
  {
    id: "M4",
    icon: Shield,
    title: "Production Hardening + Docs",
    timeline: "Weeks 13-16",
    budget: "157,000",
    deliverables: [
      "Security audit of all DAML contracts",
      "Load testing: 100 concurrent trades on testnet",
      "Apache 2.0 open-source release + developer documentation",
    ],
    criteria: "Mainnet deployment verified, p99 latency < 2s",
  },
  {
    id: "M5",
    icon: Globe,
    title: "OmniChain Gateway",
    timeline: "Weeks 17-20",
    budget: "200,000",
    deliverables: [
      "canton-bridge + canton-router crates",
      "EVM, Cosmos, Substrate adapters (Ethereum, Arbitrum, Base, Cosmos Hub, Polkadot)",
      "Cross-chain E2E test: deposit on Sepolia \u2192 trade on Canton",
    ],
    criteria: "Bridge REST API live, Prometheus monitoring dashboard",
  },
];

export default function RoadmapSection() {
  return (
    <section id="roadmap" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-cyan/80 mb-4 block">
            Roadmap
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Development <span className="gradient-text">Milestones</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            20-week plan with verifiable deliverables. Total budget:{" "}
            <span className="text-liquid-cyan font-semibold">1,000,000</span> Canton Coins.
          </p>
        </motion.div>

        <div className="space-y-4">
          {milestones.map((m, i) => (
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glass-card-hover p-6 md:p-8"
            >
              <div className="flex flex-col md:flex-row md:items-start gap-5">
                {/* Left: icon + id */}
                <div className="flex items-center gap-4 md:w-48 shrink-0">
                  <div className="w-11 h-11 rounded-xl bg-liquid-violet/10 border border-liquid-violet/20 flex items-center justify-center">
                    <m.icon size={20} className="text-liquid-violet" />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-liquid-cyan">{m.id}</span>
                    <div className="text-xs text-white/40">{m.timeline}</div>
                  </div>
                </div>

                {/* Center: content */}
                <div className="flex-1">
                  <h3 className="font-semibold mb-3">{m.title}</h3>
                  <ul className="space-y-1.5 mb-3">
                    {m.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-white/50">
                        <span className="w-1 h-1 rounded-full bg-liquid-violet/60 mt-2 shrink-0" />
                        {d}
                      </li>
                    ))}
                  </ul>
                  <div className="text-[10px] text-liquid-emerald/70 font-mono">
                    Acceptance: {m.criteria}
                  </div>
                </div>

                {/* Right: budget */}
                <div className="md:text-right shrink-0">
                  <span className="text-lg font-bold gradient-text">{m.budget}</span>
                  <div className="text-xs text-white/30">Canton Coins</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Budget breakdown */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="prismatic-glass p-8 mt-8 text-center"
        >
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {[
              { label: "M1 \u00b7 DAML Primitives", amount: "200K" },
              { label: "M2 \u00b7 Rust SDK", amount: "243K" },
              { label: "M3 \u00b7 API + dApp", amount: "200K" },
              { label: "M4 \u00b7 Hardening", amount: "157K" },
              { label: "M5 \u00b7 OmniChain", amount: "200K" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-lg font-bold text-white/90">{item.amount}</div>
                <div className="text-xs text-white/40">{item.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
