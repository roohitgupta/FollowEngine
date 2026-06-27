"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const roles = [
  { title: "Founders", desc: "Know exactly what's working for your competitors before doubling your budget on the wrong channel." },
  { title: "Growth teams", desc: "Stop reinventing the wheel. Find proven playbooks in your niche and adapt them to your brand." },
  { title: "Agencies", desc: "Deliver competitor intelligence as a service. Give clients a reason to never churn." },
];

const stats = [
  { value: "4 hrs", label: "saved per week, per marketer" },
  { value: "6 days", label: "avg. time to first insight" },
  { value: "100+", label: "monitored signals per competitor" },
];

export default function Teams() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  return (
    <section style={{ padding: "120px 24px", background: "#080808", position: "relative", overflow: "hidden" }}>
      <div aria-hidden style={{ position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)", width: "500px", height: "1px", background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)" }} />

      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "60px", alignItems: "start" }}>

          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}>
            <p style={{ fontSize: "11.5px", fontWeight: 600, color: "#00d084", textTransform: "uppercase", letterSpacing: "0.12em", marginBottom: "14px" }}>Who it's for</p>
            <h2 style={{ fontSize: "clamp(28px, 4vw, 46px)", fontWeight: 900, letterSpacing: "-0.03em", lineHeight: 1.1, color: "#fff", marginBottom: "48px" }}>
              Built for teams<br />that move fast.
            </h2>

            <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
              {roles.map((r, i) => (
                <motion.div key={r.title} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.5 }}>
                  <p style={{ fontSize: "15px", fontWeight: 700, color: "#fff", marginBottom: "6px" }}>{r.title}</p>
                  <p style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.44)", lineHeight: 1.65 }}>{r.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right — stats */}
          <div ref={ref} style={{ display: "flex", flexDirection: "column", gap: "14px", paddingTop: "52px" }}>
            {stats.map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, x: 24 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                style={{ padding: "28px 32px", borderRadius: "16px", background: "rgba(255,255,255,0.025)", border: "1px solid rgba(255,255,255,0.07)", transition: "all 0.25s" }}
                onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(0,208,132,0.2)"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.025)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
              >
                <div style={{ fontSize: "clamp(28px, 3.5vw, 38px)", fontWeight: 900, letterSpacing: "-0.03em", background: "linear-gradient(135deg, #00d084, #00f5a0)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text", marginBottom: "6px" }}>{s.value}</div>
                <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.42)" }}>{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
