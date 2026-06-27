"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus } from "lucide-react";

const faqs = [
  {
    q: "What makes FollowEngine different from other competitor tools?",
    a: "Most tools give you raw data dumps. FollowEngine uses AI to turn that data into actionable strategy summaries — what competitors are doing, why it's working, and how you can adapt it. You get intel, not spreadsheets.",
  },
  {
    q: "Which platforms does FollowEngine monitor?",
    a: "YouTube, TikTok, Google Search, Google Ads, and Meta Ads. We track organic content growth, paid ad strategies, keyword positioning, and social engagement all from one dashboard.",
  },
  {
    q: "How quickly does data update?",
    a: "Most signals update in near real-time or within 24 hours depending on the channel. Ad creative data and keyword changes are typically reflected within a few hours of detection.",
  },
  {
    q: "Can I track competitors I don't know about yet?",
    a: "Yes. Competitor Finder automatically discovers direct and indirect rivals by analyzing your domain, industry keywords, and audience overlap. You'll find competitors you didn't know existed.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — you can start a 7-day free trial with no credit card required. Full access to all features so you can see exactly what your competitors are doing before committing.",
  },
  {
    q: "How many competitors can I monitor?",
    a: "Depends on your plan. Starter covers up to 5 competitors, Growth covers 20, and Enterprise is unlimited. You can upgrade at any time and your data carries over.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section id="faq" style={{ padding: "120px 24px", background: "#080808", position: "relative" }}>
      <div aria-hidden style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "500px", height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />

      <div style={{ maxWidth: "760px", margin: "0 auto" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          style={{ textAlign: "center", marginBottom: "64px" }}>
          <p style={{ fontSize: "11.5px", fontWeight: 600, color: "rgba(255,255,255,0.35)", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "14px" }}>FAQ</p>
          <h2 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 900, letterSpacing: "-0.03em", color: "#fff" }}>
            Frequently Asked Questions
          </h2>
          <p style={{ fontSize: "15px", color: "rgba(255,255,255,0.4)", marginTop: "12px", lineHeight: 1.6 }}>
            Everything you need to know before you follow the competition.
          </p>
        </motion.div>

        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {faqs.map((faq, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              style={{
                borderRadius: "14px",
                border: "1px solid",
                borderColor: open === i ? "rgba(255,255,255,0.12)" : "rgba(255,255,255,0.07)",
                background: open === i ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
                overflow: "hidden",
                transition: "border-color 0.25s, background 0.25s",
              }}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "16px",
                  padding: "20px 24px",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  textAlign: "left",
                  fontFamily: "inherit",
                }}
              >
                <span style={{ fontSize: "15px", fontWeight: 600, color: open === i ? "#fff" : "rgba(255,255,255,0.8)", lineHeight: 1.4, transition: "color 0.2s" }}>
                  {faq.q}
                </span>
                <motion.div
                  animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  style={{ flexShrink: 0, width: 24, height: 24, borderRadius: "8px", background: open === i ? "rgba(0,208,132,0.15)" : "rgba(255,255,255,0.06)", border: `1px solid ${open === i ? "rgba(0,208,132,0.3)" : "rgba(255,255,255,0.1)"}`, display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.25s" }}
                >
                  <Plus size={13} strokeWidth={2.5} color={open === i ? "#00d084" : "rgba(255,255,255,0.5)"} />
                </motion.div>
              </button>

              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    style={{ overflow: "hidden" }}
                  >
                    <p style={{ padding: "0 24px 22px", fontSize: "14px", color: "rgba(255,255,255,0.48)", lineHeight: 1.72 }}>
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
