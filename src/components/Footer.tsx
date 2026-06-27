"use client";

import { motion } from "framer-motion";

const links = {
  Product: ["Features", "Competitor Monitor", "Channel Monitor", "Competitor Finder", "Keyword Analysis", "Pricing"],
  Company: ["About", "Blog", "Careers", "Press"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy"],
};

export default function Footer() {
  return (
    <footer style={{ background: "#080808", borderTop: "1px solid rgba(255,255,255,0.06)", padding: "64px 24px 32px", position: "relative" }}>
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Top row */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "48px", marginBottom: "64px" }}>
          {/* Brand */}
          <motion.div initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <a href="/" style={{ display: "flex", alignItems: "center", gap: "9px", textDecoration: "none", marginBottom: "16px" }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.14)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                  <circle cx="9" cy="9" r="7" stroke="white" strokeWidth="1.5" strokeOpacity="0.9"/>
                  <circle cx="9" cy="9" r="3.8" stroke="white" strokeWidth="1.5" strokeOpacity="0.5"/>
                  <circle cx="9" cy="9" r="1.4" fill="white"/>
                </svg>
              </div>
              <span style={{ color: "#fff", fontWeight: 600, fontSize: "14.5px" }}>FollowEngine</span>
            </a>
            <p style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.38)", lineHeight: 1.7, maxWidth: "240px" }}>
              AI-powered competitor growth intelligence. Track, monitor, and adapt what works.
            </p>
            {/* Socials */}
            <div style={{ display: "flex", gap: "10px", marginTop: "24px" }}>
              {["X", "Li", "Gh"].map(s => (
                <a key={s} href="#" style={{ width: 32, height: 32, borderRadius: "9px", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", display: "flex", alignItems: "center", justifyContent: "center", textDecoration: "none", color: "rgba(255,255,255,0.4)", fontSize: "11px", fontWeight: 700, transition: "all 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.background = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "#fff"; }}
                  onMouseLeave={e => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "rgba(255,255,255,0.4)"; }}
                >{s}</a>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          {Object.entries(links).map(([category, items], ci) => (
            <motion.div key={category} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: (ci + 1) * 0.06 }}>
              <p style={{ fontSize: "11.5px", fontWeight: 700, color: "rgba(255,255,255,0.85)", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: "18px" }}>{category}</p>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {items.map(item => (
                  <a key={item} href="#" style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.38)", textDecoration: "none", transition: "color 0.15s" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.78)")}
                    onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.38)")}
                  >{item}</a>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ paddingTop: "24px", borderTop: "1px solid rgba(255,255,255,0.06)", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <p style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.25)" }}>
            © {new Date().getFullYear()} FollowEngine. All rights reserved.
          </p>
          <div style={{ display: "flex", gap: "24px" }}>
            {["Privacy", "Terms", "Cookies"].map(l => (
              <a key={l} href="#" style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.25)", textDecoration: "none", transition: "color 0.15s" }}
                onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.25)")}
              >{l}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
