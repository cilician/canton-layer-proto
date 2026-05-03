"use client";

import { ArrowRight, ExternalLink, Activity } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden isolate bg-cyber-void">
      {/* Background effects */}
      <div className="absolute inset-0 mesh-bg" />
      <div className="absolute inset-0 grid-bg opacity-40" />

      {/* Floating orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-liquid-violet/10 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-liquid-blue/8 rounded-full blur-3xl animate-pulse delay-1000" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 pt-24 pb-16 text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full glass-card !rounded-full mb-8 text-sm"
        >
          <span className="status-dot" />
          <span className="text-white/70">Production Node Active</span>
          <span className="text-white/40">|</span>
          <span className="text-liquid-cyan text-xs">Canton Network</span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6"
        >
          <span className="gradient-text">DeFi Infrastructure</span>
          <br />
          <span className="text-white">for Canton Network</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-4 leading-relaxed"
        >
          The missing execution layer for institutional digital asset trading.
          <br className="hidden md:block" />
          From OTC to AMM. From Oracle to Settlement.
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-sm text-white/40 mb-10"
        >
          The only Rust SDK and DeFi layer for Canton Network
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <a
            href="https://github.com/GyberExperiments/canton-primitives"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-liquid-violet to-liquid-blue text-white font-medium text-sm whitespace-nowrap hover:shadow-[0_0_32px_rgba(139,92,246,0.4)] transition-all duration-300"
          >
            View on GitHub
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#solution"
            className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/15 text-white/70 text-sm hover:border-white/30 hover:text-white transition-all"
          >
            Overview Solution
            <ExternalLink size={14} />
          </a>
        </motion.div>

        {/* Stats row — minimal: numbers + micro-labels, 2025–2026 clarity */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 max-w-3xl mx-auto"
        >
          {[
            { label: "DAML Templates", now: "10", target: "17", sub: "+7 DeFi" },
            { label: "Rust SDK Crates", now: "14", target: "22", sub: "+8 crates" },
            { label: "Chains", now: "1", target: "6+", sub: "OmniChain" },
            { label: "Grant", value: "1M", sub: "Canton Coins" },
          ].map((stat) => (
            <div key={stat.label} className="glass-card px-4 py-4 text-center">
              {"value" in stat ? (
                <>
                  <div className="flex flex-col items-center tabular-nums">
                    <span className="text-[9px] text-white/30 uppercase tracking-widest mb-1">Target</span>
                    <span className="text-2xl font-semibold text-white leading-none">{stat.value}</span>
                  </div>
                  <div className="text-[11px] text-white/45 mt-2.5">{stat.label}</div>
                  <div className="text-[10px] text-liquid-cyan/50 mt-0.5">{stat.sub}</div>
                </>
              ) : (
                <>
                  <div className="flex items-end justify-center gap-3 tabular-nums">
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] text-white/30 uppercase tracking-widest mb-1">Now</span>
                      <span className="text-2xl font-semibold text-white/70 leading-none">{stat.now}</span>
                    </div>
                    <div className="flex flex-col items-center">
                      <span className="text-[9px] text-white/30 uppercase tracking-widest mb-1">Planned</span>
                      <span className="text-2xl font-semibold text-white leading-none">{stat.target}</span>
                    </div>
                  </div>
                  <div className="text-[11px] text-white/45 mt-2.5">{stat.label}</div>
                  {stat.sub ? (
                    <div className="text-[10px] text-liquid-cyan/50 mt-0.5">{stat.sub}</div>
                  ) : null}
                </>
              )}
            </div>
          ))}
        </motion.div>

        {/* Live indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-10 flex items-center justify-center gap-2 text-xs text-white/30"
        >
          <Activity size={12} className="text-liquid-emerald" />
          <span>Live on Canton Network DevNet</span>
        </motion.div>
      </div>
    </section>
  );
}
