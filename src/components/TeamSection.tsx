"use client";

import { motion } from "framer-motion";

const timeline = [
  {
    date: "2023 Q3",
    title: "Canton Research",
    description: "Research & analysis — Canton Network architecture, DAML, and Ledger API.",
    active: false,
  },
  {
    date: "2024 Q1–Q3",
    title: "Internal Prototyping",
    description: "DAML contract experiments, Participant Node setup, architecture design.",
    active: false,
  },
  {
    date: "2025 Q4",
    title: "Public Launch",
    description: "Canton OTC platform deployed to production on dedicated infrastructure.",
    active: false,
  },
  {
    date: "2026 Q1",
    title: "SDK & Templates",
    description: "10 production-ready DAML templates and comprehensive 14-crate Rust SDK.",
    active: true,
  },
];

const team = [
  {
    role: "Lead Engineer",
    expertise: "10+ years in distributed systems. Canton research since 2023.",
  },
  {
    role: "Backend Engineer",
    expertise: "Rust expert, gRPC, Canton Ledger API integration.",
  },
  {
    role: "Frontend Engineer",
    expertise: "Next.js, React, DeFi UX specialist.",
  },
  {
    role: "Compliance",
    expertise: "SEC, FCA, EU MiCA regulatory experience.",
  },
];

export default function TeamSection() {
  return (
    <section id="team" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-blue/80 mb-4 block">
            Track Record
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Our <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 md:p-12 mb-12"
        >
          <div className="relative">
            {/* Line */}
            <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-liquid-violet/40 via-liquid-blue/40 to-liquid-cyan/40 hidden md:block" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.date}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  className="flex gap-6 items-start"
                >
                  <div className="relative shrink-0 hidden md:block">
                    <div
                      className={`w-[15px] h-[15px] rounded-full border-2 ${
                        item.active
                          ? "border-liquid-cyan bg-liquid-cyan/30 shadow-[0_0_12px_rgba(6,182,212,0.5)]"
                          : "border-white/20 bg-cyber-deep"
                      }`}
                    />
                  </div>
                  <div>
                    <span className="text-xs font-mono text-liquid-violet">{item.date}</span>
                    <h4 className="font-semibold mt-1">{item.title}</h4>
                    <p className="text-sm text-white/50 mt-1">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Team */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {team.map((member, i) => (
            <motion.div
              key={member.role}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="glass-card p-6 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-liquid-violet/20 to-liquid-blue/20 border border-white/10 flex items-center justify-center mx-auto mb-4">
                <span className="text-sm font-bold gradient-text">
                  {member.role.charAt(0)}
                </span>
              </div>
              <h4 className="text-sm font-semibold mb-2">{member.role}</h4>
              <p className="text-xs text-white/45 leading-relaxed">{member.expertise}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
