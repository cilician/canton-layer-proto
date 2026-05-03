"use client";

import { motion } from "framer-motion";
import { Globe, Shield, Layers, Zap, Lock } from "lucide-react";

const adapterGroups = [
  {
    adapter: "EVM Adapter",
    desc: "Alloy · Solidity · JSON-RPC",
    chains: [
      { name: "Ethereum", color: "text-[#627EEA]" },
      { name: "Arbitrum", color: "text-[#28A0F0]" },
      { name: "Base", color: "text-[#0052FF]" },
      { name: "Avalanche", color: "text-[#E84142]" },
      { name: "BNB Chain", color: "text-[#F0B90B]" },
    ],
  },
  {
    adapter: "Cosmos Adapter",
    desc: "IBC Protocol · Tendermint",
    chains: [
      { name: "Cosmos Hub", color: "text-liquid-cyan" },
      { name: "Osmosis", color: "text-[#5E12A0]" },
    ],
  },
  {
    adapter: "Substrate Adapter",
    desc: "XCMP · Parachains",
    chains: [
      { name: "Polkadot", color: "text-[#E6007A]" },
    ],
  },
  {
    adapter: "SVM Adapter",
    desc: "Wormhole · Solana RPC",
    chains: [
      { name: "Solana", color: "text-[#14F195]" },
    ],
    planned: true,
  },
];

const bridges = [
  { name: "Temple Bridge", desc: "USDC · Ethereum · Base · BNB" },
  { name: "Gravity Bridge", desc: "WETH · USDT · wstETH" },
  { name: "IBC Protocol", desc: "Cosmos ↔ Canton" },
  { name: "LayerZero V2", desc: "Universal messaging layer" },
  { name: "Wormhole", desc: "Solana ↔ Canton (planned)" },
];

const advantages = [
  {
    icon: Shield,
    title: "Compliance by Default",
    text: "Every cross-chain transaction inherits Canton's built-in KYC/AML and full audit trail. No external compliance layer needed.",
  },
  {
    icon: Lock,
    title: "Privacy-Preserving",
    text: "Sub-transaction privacy via DAML. Counterparties see only what they need. ZK proof verification for cross-chain transactions.",
  },
  {
    icon: Zap,
    title: "Atomic Settlement",
    text: "Cross-chain swaps with cryptographic finality. No partial fills, no counterparty risk — settled on-chain.",
  },
  {
    icon: Layers,
    title: "Unified Liquidity",
    text: "Institutional portfolios span chains. Canton Layer aggregates liquidity from Ethereum, Cosmos, Polkadot into one compliant interface.",
  },
];

export default function OmniChainSection() {
  return (
    <section id="omnichain" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-cyan/80 mb-4 block">
            OmniChain Gateway
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Canton as the{" "}
            <span className="gradient-text">Institutional Hub</span>
            <br />
            for Every Blockchain
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto leading-relaxed">
            Institutions hold assets across Ethereum, Cosmos, Polkadot and more.
            Canton Layer is the single compliant gateway — connecting fragmented liquidity
            while preserving privacy, regulatory compliance, and cryptographic settlement guarantees.
          </p>
        </motion.div>

        {/* Canton Hub + Adapter groups */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-6"
        >
          {/* Canton Hub */}
          <div className="glass-card border border-liquid-violet/30 bg-liquid-violet/5 ring-1 ring-liquid-violet/20 p-5 max-w-xs mx-auto text-center mb-6">
            <div className="text-lg font-bold text-liquid-violet">Canton Network</div>
            <div className="text-[10px] text-white/40 mt-1">Privacy · Compliance · Settlement Hub</div>
          </div>

          {/* Adapter groups */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {adapterGroups.map((group) => (
              <div key={group.adapter} className="glass-card p-4">
                <div className="text-xs font-semibold text-white/70 mb-1">{group.adapter}</div>
                <div className="text-[9px] text-white/30 mb-3">{group.desc}</div>
                <div className="space-y-1.5">
                  {group.chains.map((c) => (
                    <div key={c.name} className={`text-xs font-medium ${c.color}`}>{c.name}</div>
                  ))}
                </div>
                {group.planned && (
                  <div className="text-[9px] text-warm-amber/60 mt-2 uppercase tracking-wider">Planned</div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Bridge protocols */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-card p-6 mb-10"
        >
          <div className="text-xs uppercase tracking-widest text-white/30 text-center mb-5">Bridge Protocols</div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {bridges.map((b) => (
              <div key={b.name} className="text-center">
                <div className="text-sm font-semibold text-liquid-cyan mb-1">{b.name}</div>
                <div className="text-[10px] text-white/40 leading-relaxed">{b.desc}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Advantages */}
        <div className="grid md:grid-cols-2 gap-5">
          {advantages.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="glass-card glass-card-hover p-7 flex gap-4"
            >
              <div className="w-10 h-10 rounded-xl bg-liquid-violet/10 border border-liquid-violet/20 flex items-center justify-center shrink-0">
                <item.icon size={18} className="text-liquid-violet" />
              </div>
              <div>
                <h3 className="font-semibold text-sm mb-2">{item.title}</h3>
                <p className="text-xs text-white/50 leading-relaxed">{item.text}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Key insight callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="prismatic-glass p-8 mt-8 text-center"
        >
          <Globe size={28} className="text-liquid-cyan mx-auto mb-4" />
          <p className="text-white/70 max-w-2xl mx-auto text-sm leading-relaxed">
            Unlike EVM bridges that move assets without compliance context, Canton Layer routes
            institutional liquidity through a{" "}
            <span className="text-white font-medium">privacy-preserving, regulation-ready hub</span>{" "}
            — giving funds and family offices a single point of access to all major blockchain ecosystems
            with full KYC, audit trail, and cryptographic settlement.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
