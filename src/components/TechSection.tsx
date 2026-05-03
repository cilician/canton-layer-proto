"use client";

import { motion } from "framer-motion";
import { Server, Code2, Box, Database, Cpu, Globe } from "lucide-react";

const ledgerServices = [
  "CommandService (sync submit + wait)",
  "CommandSubmissionService (async)",
  "CommandCompletionService (tracking)",
  "TransactionService (filtered fetch)",
  "ActiveContractsService (ACS queries)",
  "PartyManagementService",
  "PackageService",
];

const sdkCrates = [
  { name: "canton-otc-api", status: "Ready", desc: "REST API server (2,058 LOC)" },
  { name: "canton-core", status: "Ready", desc: "Types, traits, errors (800 LOC)" },
  { name: "canton-ledger-api", status: "Ready", desc: "gRPC Ledger API v2 client" },
  { name: "canton-wallet", status: "Ready", desc: "Multi-chain key derivation" },
  { name: "canton-crypto", status: "Ready", desc: "Ed25519, P-256, secp256k1" },
  { name: "canton-transport", status: "Ready", desc: "Tonic 0.14 gRPC + TLS" },
  { name: "bridge-core", status: "Ready", desc: "Bridge domain types (630 LOC)" },
  { name: "bridge-db", status: "Ready", desc: "PostgreSQL repository" },
  { name: "bridge-orchestrator", status: "Ready", desc: "Bridge engine (800 LOC)" },
  { name: "canton-sdk", status: "Grant M2", desc: "Unified facade crate → crates.io" },
  { name: "canton-defi", status: "Grant M2", desc: "DeFi template bindings" },
  { name: "canton-matching", status: "Grant M2", desc: "Order matching primitives" },
  { name: "canton-oracle", status: "Grant M2", desc: "Price feed aggregation" },
  { name: "canton-bridge", status: "Grant M5", desc: "OmniChain bridge adapters" },
  { name: "canton-router", status: "Grant M5", desc: "Cross-chain message routing" },
];

const infraItems = [
  { icon: Server, label: "Participant Node", value: "Canton Network" },
  { icon: Globe, label: "gRPC Endpoint", value: "Port 30501" },
  { icon: Globe, label: "HTTP / Axum 0.8", value: "Port 30757" },
  { icon: Database, label: "Smart Contracts", value: "DAML 2.10.3" },
  { icon: Cpu, label: "Monitoring", value: "Prometheus + Grafana" },
  { icon: Box, label: "Deployment", value: "Kubernetes" },
];

const codeExample = `// Connect to Canton Ledger API v2
let client = LedgerApiClient::connect(
    "http://node.canton-network.example:30501"
).await?;

// Create OTC Offer
let command = Command::create(
    "OtcOffer:Canton::0.1.0",
    json!({
        "offerId": "OTC-2026-001",
        "initiator": party_id,
        "asset": { "symbol": "BTC", "amount": 100 },
        "price": { "currency": "USD", "amount": 4250000 },
        "minComplianceLevel": "TIER_3",
        "allowedJurisdictions": ["CH", "SG", "US"]
    })
);

client.submit_and_wait(command).await?;`;

export default function TechSection() {
  return (
    <section id="tech" className="relative py-32 section-glow">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-xs uppercase tracking-widest text-liquid-emerald/80 mb-4 block">
            Deep Expertise
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Technical <span className="gradient-text">Architecture</span>
          </h2>
          <p className="text-white/50 max-w-xl mx-auto">
            Full-stack Canton expertise: Ledger API v2, DAML contracts, Rust SDK,
            and production infrastructure.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {/* Ledger API v2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-liquid-blue/10 border border-liquid-blue/20 flex items-center justify-center">
                <Code2 size={18} className="text-liquid-blue" />
              </div>
              <div>
                <h3 className="font-semibold">Ledger API v2</h3>
                <p className="text-xs text-white/40">Full integration</p>
              </div>
            </div>
            <ul className="space-y-2.5">
              {ledgerServices.map((s) => (
                <li key={s} className="flex items-start gap-2 text-sm text-white/60">
                  <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-liquid-blue/60 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Rust SDK */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="glass-card p-8"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-warm-coral/10 border border-warm-coral/20 flex items-center justify-center">
                <Box size={18} className="text-warm-coral" />
              </div>
              <div>
                <h3 className="font-semibold">Rust SDK — 14 Crates → 22</h3>
                <p className="text-xs text-white/40">~4,500 LOC today · Tokio + Tonic 0.14 + Prost · Grant delivers +8 crates</p>
              </div>
            </div>
            <div className="space-y-2">
              {sdkCrates.map((c) => (
                <div
                  key={c.name}
                  className="flex items-center justify-between py-2 border-b border-white/5 last:border-0"
                >
                  <div>
                    <span className="font-mono text-xs text-liquid-cyan">{c.name}</span>
                    <span className="text-xs text-white/30 ml-2">{c.desc}</span>
                  </div>
                  <span
                    className={`text-[10px] px-2 py-0.5 rounded-full ${
                      c.status === "Ready"
                        ? "bg-liquid-emerald/10 text-liquid-emerald"
                        : c.status.startsWith("Grant")
                        ? "bg-liquid-violet/10 text-liquid-violet"
                        : "bg-warm-amber/10 text-warm-amber"
                    }`}
                  >
                    {c.status}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Infrastructure */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="glass-card p-8"
          >
            <h3 className="font-semibold mb-6">Production Infrastructure</h3>
            <div className="grid grid-cols-2 gap-4">
              {infraItems.map((item) => (
                <div key={item.label} className="flex items-start gap-3">
                  <item.icon size={16} className="text-white/30 mt-0.5 shrink-0" />
                  <div>
                    <div className="text-xs text-white/40">{item.label}</div>
                    <div className="text-sm font-mono text-white/80">{item.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Code Example */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-1 overflow-hidden"
          >
            <div className="flex items-center gap-2 px-5 py-3 border-b border-white/5">
              <span className="w-3 h-3 rounded-full bg-warm-coral/40" />
              <span className="w-3 h-3 rounded-full bg-warm-amber/40" />
              <span className="w-3 h-3 rounded-full bg-liquid-emerald/40" />
              <span className="text-xs text-white/30 ml-2 font-mono">example.rs</span>
            </div>
            <pre className="p-5 text-xs font-mono text-white/60 leading-relaxed overflow-x-auto">
              <code>{codeExample}</code>
            </pre>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
