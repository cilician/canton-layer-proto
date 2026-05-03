"use client";

import { motion } from "framer-motion";
import { Rocket, Server, Users, Wrench } from "lucide-react";

const points = [
  {
    icon: Rocket,
    title: "Already Built, Not a Proposal",
    description:
      "We're not asking for funding for an idea. We've already built 10 production DAML templates (1,666 LOC), a 14-crate Rust SDK (6,894 LOC), and a live OTC platform. This grant delivers 7 new DeFi primitives including Dark Pool, OmniChain Gateway, and crates.io publish. The only Rust SDK for Canton — DevKit (#18) builds CLI tools, Nexus (#15) provides TypeScript bindings, we deliver the Rust layer.",
  },
  {
    icon: Server,
    title: "Only DeFi Deployment on DevNet",
    description:
      "The sole DeFi service deployed on Canton DevNet with 15 REST endpoints. Production hardening and mainnet connection for institutional trades is next.",
  },
  {
    icon: Users,
    title: "Working Platform & Transactions",
    description:
      "Not theoretical adoption. The OTC platform is live on DevNet with compliant trading flows and full audit trails — institutional onboarding in progress.",
  },
  {
    icon: Wrench,
    title: "Full-Stack Expertise",
    description:
      "End-to-end capability across DAML smart contracts, Rust SDK development, Next.js frontend, and production infrastructure management.",
  },
];

export default function WhyUsSection() {
  return (
    <section className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-warm-amber/80 mb-4 block">
            Why Us
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            The Right <span className="gradient-text">Partners</span>
          </h2>
        </motion.div>

        {/* Positioning statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="prismatic-glass p-10 mb-12 text-center max-w-3xl mx-auto"
        >
          <p className="text-white/70 leading-relaxed text-sm md:text-base">
            Built by{" "}
            <span className="text-white font-medium">Gybernaty & Kikimora Strategic Partnership</span>
            {" "}&mdash; we don&apos;t pitch ideas, we ship infrastructure.
            Our DeFi layer is{" "}
            <span className="text-liquid-emerald font-medium">production-ready and battle-testing on DevNet</span> at{" "}
            <a href="https://1otc.cc" target="_blank" rel="noopener noreferrer" className="text-liquid-cyan underline underline-offset-2 hover:text-liquid-cyan/80 transition-colors">1otc.cc</a>
            {" "}&mdash; institutional OTC trades with{" "}
            <span className="text-liquid-cyan font-medium">on-chain compliance, sub-transaction privacy, and cryptographic audit trails</span>.
            While others write whitepapers, we write Rust and DAML.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {points.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-8 flex gap-5"
            >
              <div className="w-11 h-11 rounded-xl bg-warm-amber/10 border border-warm-amber/20 flex items-center justify-center shrink-0">
                <item.icon size={20} className="text-warm-amber" />
              </div>
              <div>
                <h3 className="font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-white/50 leading-relaxed">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
