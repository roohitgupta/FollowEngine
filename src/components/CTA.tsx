"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section style={{ padding: "120px 24px", background: "#080808", position: "relative", overflow: "hidden" }}>
      {/* top separator */}
      <div aria-hidden style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "500px", height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />

      {/* green bloom */}
      <div aria-hidden style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: "700px", height: "400px", background: "radial-gradient(ellipse at center, rgba(0,208,132,0.08) 0%, transparent 65%)", pointerEvents: "none", filter: "blur(20px)" }} />

      {/* grid */}
      <div aria-hidden style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,0.02) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.02) 1px, transparent 1px)", backgroundSize: "64px 64px", maskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 80%)", WebkitMaskImage: "radial-gradient(ellipse 80% 70% at 50% 50%, black 20%, transparent 80%)", pointerEvents: "none" }} />

      <div style={{ maxWidth: "680px", margin: "0 auto", textAlign: "center", position: "relative", zIndex: 1 }}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <h2 style={{ fontSize: "clamp(40px, 6vw, 72px)", fontWeight: 900, letterSpacing: "-0.04em", lineHeight: 1.05, color: "#fff", marginBottom: "24px" }}>
            Copy What Works.
          </h2>
          <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.48)", lineHeight: 1.65, marginBottom: "40px", maxWidth: "440px", margin: "0 auto 40px" }}>
            Stop building in the dark. Follow the competitors who already figured it out — and move faster because of it.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
            <motion.a
              href="#"
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
              style={{ display: "flex", alignItems: "center", gap: "8px", padding: "15px 32px", borderRadius: "9999px", background: "#fff", color: "#000", fontSize: "15px", fontWeight: 700, textDecoration: "none", boxShadow: "0 4px 24px rgba(0,0,0,0.4)" }}
            >
              Start Following Free
              <ArrowRight size={16} strokeWidth={2.5} />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              style={{ display: "flex", alignItems: "center", padding: "15px 28px", borderRadius: "9999px", background: "transparent", border: "1px solid rgba(255,255,255,0.14)", color: "rgba(255,255,255,0.68)", fontSize: "15px", fontWeight: 500, textDecoration: "none" }}
            >
              View pricing
            </motion.a>
          </div>

          <p style={{ marginTop: "20px", fontSize: "12.5px", color: "rgba(255,255,255,0.25)" }}>
            No credit card required · 7-day free trial · Cancel anytime
          </p>
        </motion.div>
      </div>
    </section>
  );
}
