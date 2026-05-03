"use client";

import { CheckCircle2, Shield, Lock, FileCheck } from "lucide-react";
import { motion } from "framer-motion";

const existingPrimitives = [
  { name: "OTC Trading (OtcOffer)", status: "Production", description: "Full multi-party workflow with partial fills and multi-jurisdiction compliance" },
  { name: "Escrow", status: "Production", description: "10-choice escrow with arbitration for atomic settlement" },
  { name: "Collateral", status: "Production", description: "Lock/release/forfeit with invariant proof and margin rules" },
  { name: "Settlement", status: "Production", description: "Multi-confirmation tracking with full audit trail" },
  { name: "Treasury Bills", status: "Production", description: "Institutional T-Bill tokenization with yield distribution" },
];

const plannedPrimitives = [
  { name: "Matching Engine", description: "On-chain order book with price-time priority" },
  { name: "Liquidity Pools", description: "Constant-product AMM (x*y=k) for DAML" },
  { name: "Price Oracle", description: "Multi-source feeds with median aggregation" },
  { name: "Atomic Swaps", description: "Two-phase cross-asset swaps with timeout" },
  { name: "Multi-Party Settlement", description: "Batch netting across N parties" },
  { name: "Compliance Gateway", description: "Pluggable per-jurisdiction checks" },
  { name: "Dark Pool", description: "Institutional anonymous block trading with Canton sub-tx privacy" },
];

const advantages = [
  {
    icon: Shield,
    title: "Compliance by Design",
    text: "DAML smart contracts enforce compliance rules at the code level. Every trade is compliant by construction, not by inspection.",
  },
  {
    icon: Lock,
    title: "Canton Privacy",
    text: "Sub-transaction privacy ensures data is visible only to authorized participants. No public exposure of institutional positions.",
  },
  {
    icon: FileCheck,
    title: "Full Audit Trail",
    text: "Every action is recorded on the Canton ledger with cryptographic proof. Regulators get complete, verifiable transaction history.",
  },
];

export default function SolutionSection() {
  return (
    <section id="solution" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-cyan/80 mb-4 block">
            Our Solution
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-2">
            <span className="gradient-text">DeFi Primitives</span> for Canton
          </h2>
          <p className="text-white/30 max-w-lg mx-auto text-sm tracking-wide mb-6 mt-2">
            17 DAML templates (~4,000 LOC) · 22-crate Rust SDK · 40+ REST endpoints
          </p>
          <p className="text-white/60 max-w-2xl mx-auto leading-relaxed text-base">
            Speed without trade-offs. Safety without overhead. Infrastructure so solid it disappears — leaving only one seamless layer for every service, every blockchain on Canton.
          </p>
        </motion.div>

        {/* Existing Primitives */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="glass-card p-1 mb-6 overflow-hidden"
        >
          <div className="px-6 py-3 border-b border-white/10">
            <span className="text-xs uppercase tracking-widest text-liquid-emerald/80">Existing (Production)</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {existingPrimitives.map((c) => (
                  <tr
                    key={c.name}
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-liquid-cyan text-xs">
                      {c.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <CheckCircle2 size={14} className="text-liquid-emerald" />
                        <span className="text-liquid-emerald">{c.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-white/50 text-xs hidden md:table-cell">
                      {c.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Planned Primitives */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-1 mb-16 overflow-hidden"
        >
          <div className="px-6 py-3 border-b border-white/10">
            <span className="text-xs uppercase tracking-widest text-warm-amber/80">Planned (Grant)</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <tbody>
                {plannedPrimitives.map((c) => (
                  <tr
                    key={c.name}
                    className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="px-6 py-4 font-mono text-liquid-cyan text-xs">
                      {c.name}
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 text-xs">
                        <span className="w-2 h-2 rounded-full bg-warm-amber/60" />
                        <span className="text-warm-amber">Planned</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 text-white/50 text-xs hidden md:table-cell">
                      {c.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Advantages */}
        <div className="grid md:grid-cols-3 gap-6">
          {advantages.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-8 text-center"
            >
              <div className="w-12 h-12 rounded-2xl bg-liquid-violet/10 border border-liquid-violet/20 flex items-center justify-center mx-auto mb-5">
                <item.icon size={22} className="text-liquid-violet" />
              </div>
              <h3 className="text-base font-semibold mb-3">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">{item.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
