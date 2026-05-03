"use client";

import { ShieldOff, Eye, Users, Layers } from "lucide-react";
import { motion } from "framer-motion";

const problems = [
  {
    icon: ShieldOff,
    title: "No Regulatory Compliance",
    description:
      "Existing DeFi protocols don't meet institutional regulatory requirements. Banks and funds cannot participate without compliant infrastructure.",
    color: "text-warm-coral",
  },
  {
    icon: Eye,
    title: "Lack of Transparency",
    description:
      "No verifiable audit trail for compliance officers and KYC processes. Regulators cannot inspect transaction history reliably.",
    color: "text-warm-amber",
  },
  {
    icon: Users,
    title: "Counterparty Risk",
    description:
      "No reliable escrow mechanism for large institutional trades. Settlement relies on trust rather than cryptographic guarantees.",
    color: "text-liquid-violet",
  },
  {
    icon: Layers,
    title: "Fragmented Liquidity Across Chains",
    description:
      "Institutional portfolios span Ethereum, Cosmos, Polkadot and more — but there is no compliant, unified gateway to trade, settle and audit across all of them from a single interface.",
    color: "text-liquid-cyan",
  },
];

export default function ProblemSection() {
  return (
    <section id="problem" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-violet/80 mb-4 block">
            The Problem
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Why Institutions{" "}
            <span className="gradient-text">Can&apos;t Enter DeFi</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Institutional investors manage trillions in assets but remain locked out of
            decentralized finance due to fundamental infrastructure gaps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {problems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card glass-card-hover p-8"
            >
              <item.icon size={28} className={`${item.color} mb-4`} />
              <h3 className="text-lg font-semibold mb-3">{item.title}</h3>
              <p className="text-sm text-white/50 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
