"use client";

import { motion } from "framer-motion";
import { Target, Compass, CheckSquare, Star, ShieldCheck, Clock } from "lucide-react";

const criteria = [
  {
    icon: Target,
    criterion: "Impact & Value",
    response:
      "Open-source Rust SDK, DAML DeFi primitives, and OmniChain gateway will become the foundation for institutional DeFi on Canton — from matching engines to cross-chain settlement.",
    color: "text-liquid-violet",
    bgColor: "bg-liquid-violet/10",
    borderColor: "border-liquid-violet/20",
  },
  {
    icon: Compass,
    criterion: "Protocol Alignment",
    response:
      "100% aligned — built natively on Ledger API v2, DAML smart contracts, and Canton Participant Node. No external dependencies.",
    color: "text-liquid-blue",
    bgColor: "bg-liquid-blue/10",
    borderColor: "border-liquid-blue/20",
  },
  {
    icon: CheckSquare,
    criterion: "Scope & Feasibility",
    response:
      "Working prototype validated on DevNet with 4,500+ lines of code. This grant funds production hardening and open-sourcing, not building from scratch.",
    color: "text-liquid-cyan",
    bgColor: "bg-liquid-cyan/10",
    borderColor: "border-liquid-cyan/20",
  },
  {
    icon: Star,
    criterion: "Quality & Cost",
    response:
      "Battle-tested on Canton DevNet. 1,000,000 CC budget detailed across 5 concrete milestones with measurable acceptance criteria.",
    color: "text-warm-amber",
    bgColor: "bg-warm-amber/10",
    borderColor: "border-warm-amber/20",
  },
  {
    icon: ShieldCheck,
    criterion: "Security",
    response:
      "Third-party security audit and formal verification included in budget (M4). DAML provides built-in authorization model.",
    color: "text-liquid-emerald",
    bgColor: "bg-liquid-emerald/10",
    borderColor: "border-liquid-emerald/20",
  },
  {
    icon: Clock,
    criterion: "Long-term Sustainability",
    response:
      "Team committed to 2+ years of maintenance and open-source support. Apache 2.0 license ensures Foundation can fork and maintain independently.",
    color: "text-warm-coral",
    bgColor: "bg-warm-coral/10",
    borderColor: "border-warm-coral/20",
  },
];

export default function EvaluationSection() {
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
          <span className="text-xs uppercase tracking-widest text-warm-coral/80 mb-4 block">
            Evaluation Criteria
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            How We <span className="gradient-text">Score</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Our response to each Canton Foundation Tech & Ops Committee evaluation criterion.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {criteria.map((item, i) => (
            <motion.div
              key={item.criterion}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="glass-card glass-card-hover p-7"
            >
              <div className={`w-10 h-10 rounded-xl ${item.bgColor} border ${item.borderColor} flex items-center justify-center mb-4`}>
                <item.icon size={18} className={item.color} />
              </div>
              <h3 className={`text-sm font-semibold mb-2 ${item.color}`}>
                {item.criterion}
              </h3>
              <p className="text-xs text-white/50 leading-relaxed">{item.response}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
