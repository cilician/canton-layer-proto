"use client";

import { motion } from "framer-motion";
import { Mail, ExternalLink } from "lucide-react";

export default function CtaSection() {
  return (
    <section className="relative py-32 isolate bg-cyber-void">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="prismatic-glass p-12 md:p-16 text-center"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">
            Let&apos;s Build the Future of{" "}
            <span className="gradient-text">Institutional DeFi</span>
          </h2>
          <p className="text-white/50 max-w-lg mx-auto mb-10 leading-relaxed">
            We are ready to accelerate Canton ecosystem growth with open-source tools,
            production-grade infrastructure, and deep expertise.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <a
              href="mailto:dev-fund@canton.foundation"
              className="flex items-center gap-2 px-8 py-3.5 rounded-full border border-white/15 text-white/70 text-sm hover:border-white/30 hover:text-white transition-all"
            >
              <Mail size={14} />
              Contact Us
            </a>
          </div>

          {/* Links */}
          <div className="flex flex-wrap items-center justify-center gap-6 text-xs text-white/40">
            <a
              href="https://canton.foundation/grants-program/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
            >
              Grant Program <ExternalLink size={10} />
            </a>
            <a
              href="https://docs.sync.global/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
            >
              Canton Docs <ExternalLink size={10} />
            </a>
            <a
              href="https://github.com/canton-foundation/canton-dev-fund/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 hover:text-white/60 transition-colors"
            >
              Dev Fund GitHub <ExternalLink size={10} />
            </a>
          </div>
        </motion.div>
      </div>

      {/* Footer */}
      <div className="max-w-6xl mx-auto px-6 mt-16 pt-8 border-t border-white/5">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-white/30">
          <div>
            <span className="gradient-text font-semibold">Canton DeFi Infrastructure Layer</span>
            <span className="ml-2">by Gybernaty</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="status-dot" />
            <span>DevNet Node Active</span>
            <span className="text-white/15">|</span>
            <span className="text-liquid-cyan/50 text-xs">Canton Network</span>
          </div>
        </div>
      </div>
    </section>
  );
}
