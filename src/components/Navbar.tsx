"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { BarChart2, Radio, Search, TrendingUp, Menu, X } from "lucide-react";

const dropdownItems = [
  {
    icon: BarChart2,
    label: "Competitor Monitor",
    desc: "Track brands, websites, and market activity.",
  },
  {
    icon: Radio,
    label: "Channel Monitor",
    desc: "Monitor YouTube, TikTok, and social channels.",
  },
  {
    icon: Search,
    label: "Competitor Finder",
    desc: "Discover direct and indirect competitors by domain.",
  },
  {
    icon: TrendingUp,
    label: "Keyword Analysis",
    desc: "Analyze keyword demand, CPC, and intent.",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const openDropdown = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setDropdownOpen(true);
  };

  const closeDropdown = () => {
    closeTimer.current = setTimeout(() => setDropdownOpen(false), 120);
  };

  return (
    <>
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "fixed",
          top: scrolled ? "10px" : "14px",
          left: 0,
          right: 0,
          display: "flex",
          justifyContent: "center",
          zIndex: 100,
          padding: "0 16px",
          transition: "top 0.4s ease",
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            pointerEvents: "all",
            display: "flex",
            alignItems: "center",
            width: "100%",
            maxWidth: "900px",
            height: "52px",
            padding: "0 8px 0 16px",
            borderRadius: "14px",
            background: scrolled
              ? "rgba(12, 12, 18, 0.88)"
              : "rgba(14, 14, 20, 0.72)",
            backdropFilter: "blur(4px) saturate(180%)",
            WebkitBackdropFilter: "blur(28px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.09)",
            boxShadow: scrolled
              ? "0 1px 0 rgba(255,255,255,0.05) inset, 0 12px 40px rgba(0,0,0,0.65), 0 2px 10px rgba(0,0,0,0.4)"
              : "0 1px 0 rgba(255,255,255,0.05) inset, 0 8px 32px rgba(0,0,0,0.5), 0 2px 8px rgba(0,0,0,0.3)",
            transition: "all 0.4s ease",
          }}
        >
          {/* Logo */}
          <a
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              textDecoration: "none",
              flexShrink: 0,
              marginRight: "4px",
            }}
          >
            <div
              style={{
                width: 28,
                height: 28,
                borderRadius: "7px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.12)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <svg width="14" height="14" viewBox="0 0 18 18" fill="none">
                <circle cx="9" cy="9" r="7" stroke="white" strokeWidth="1.5" strokeOpacity="0.9" />
                <circle cx="9" cy="9" r="3.8" stroke="white" strokeWidth="1.5" strokeOpacity="0.5" />
                <circle cx="9" cy="9" r="1.4" fill="white" />
              </svg>
            </div>
            <span
              style={{
                color: "#fff",
                fontWeight: 600,
                fontSize: "14px",
                letterSpacing: "-0.3px",
                whiteSpace: "nowrap",
              }}
            >
              FollowEngine
            </span>
          </a>

          {/* Center nav */}
          <div
            style={{
              flex: 1,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "1px",
            }}
          >
            <NavLink label="Features" href="#features" />

            {/* Dropdown */}
            <div
              style={{ position: "relative" }}
              onMouseEnter={openDropdown}
              onMouseLeave={closeDropdown}
            >
              <button
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "5px",
                  padding: "6px 13px",
                  borderRadius: "8px",
                  background: dropdownOpen ? "rgba(255,255,255,0.07)" : "transparent",
                  border: `1px solid ${dropdownOpen ? "rgba(255,255,255,0.08)" : "transparent"}`,
                  cursor: "pointer",
                  color: dropdownOpen ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.5)",
                  fontSize: "13.5px",
                  fontWeight: 500,
                  whiteSpace: "nowrap",
                  fontFamily: "inherit",
                  transition: "all 0.15s",
                }}
              >
                Competitor Intelligence
                <motion.svg
                  animate={{ rotate: dropdownOpen ? 180 : 0 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  width="12"
                  height="12"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ opacity: 0.5 }}
                >
                  <polyline points="2,4 6,8 10,4" />
                </motion.svg>
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    style={{
                      position: "absolute",
                      top: "calc(100% + 10px)",
                      left: "50%",
                      transform: "translateX(-50%)",
                      width: "400px",
                      borderRadius: "14px",
                      background: "rgba(12, 12, 18, 0.96)",
                      backdropFilter: "blur(32px) saturate(160%)",
                      WebkitBackdropFilter: "blur(32px) saturate(160%)",
                      border: "1px solid rgba(255,255,255,0.09)",
                      boxShadow:
                        "0 1px 0 rgba(255,255,255,0.05) inset, 0 24px 56px rgba(0,0,0,0.75), 0 8px 20px rgba(0,0,0,0.4)",
                      padding: "8px",
                      zIndex: 200,
                    }}
                  >
                    {/* 2x2 grid */}
                    <div
                      style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "4px",
                      }}
                    >
                      {dropdownItems.map((item, i) => (
                        <DropdownItem key={item.label} item={item} index={i} />
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink label="Pricing" href="#pricing" />
          </div>

          {/* Right CTAs */}
          <div style={{ display: "flex", alignItems: "center", gap: "4px", flexShrink: 0 }}>
            <LoginLink />
            <CTAButton />
          </div>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            style={{
              background: "none",
              border: "none",
              color: "rgba(255,255,255,0.7)",
              cursor: "pointer",
              padding: "4px",
              marginLeft: "8px",
              display: "none", // show via media query in your CSS
            }}
            className="mobile-toggle"
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 90,
              background: "rgba(8,8,14,0.98)",
              backdropFilter: "blur(20px)",
              display: "flex",
              flexDirection: "column",
              paddingTop: "80px",
              paddingLeft: "20px",
              paddingRight: "20px",
            }}
          >
            {["Features", "Competitor Intelligence", "Pricing"].map((item, i) => (
              <motion.a
                key={item}
                href="#"
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.06 }}
                onClick={() => setMobileOpen(false)}
                style={{
                  padding: "14px 16px",
                  fontSize: "16px",
                  fontWeight: 500,
                  color: "rgba(255,255,255,0.72)",
                  textDecoration: "none",
                  borderRadius: "10px",
                  transition: "background 0.15s",
                }}
              >
                {item}
              </motion.a>
            ))}
            <div
              style={{
                height: "1px",
                background: "rgba(255,255,255,0.07)",
                margin: "16px 0",
              }}
            />
            <a
              href="#"
              style={{
                padding: "14px 16px",
                fontSize: "15px",
                color: "rgba(255,255,255,0.5)",
                textDecoration: "none",
              }}
            >
              Log In
            </a>
            <a
              href="#"
              style={{
                marginTop: "8px",
                padding: "14px",
                borderRadius: "10px",
                background: "#fff",
                color: "#0a0a10",
                fontSize: "15px",
                fontWeight: 600,
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Get Started →
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ── Sub-components ── */

function NavLink({ label, href }: { label: string; href: string }) {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href={href}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "6px 13px",
        borderRadius: "8px",
        color: hovered ? "rgba(255,255,255,0.92)" : "rgba(255,255,255,0.5)",
        fontSize: "13.5px",
        fontWeight: 500,
        textDecoration: "none",
        whiteSpace: "nowrap",
        background: hovered ? "rgba(255,255,255,0.07)" : "transparent",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.08)" : "transparent"}`,
        transition: "all 0.15s",
      }}
    >
      {label}
    </a>
  );
}

function LoginLink() {
  const [hovered, setHovered] = useState(false);
  return (
    <a
      href="#"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        padding: "6px 13px",
        borderRadius: "8px",
        color: hovered ? "rgba(255,255,255,0.88)" : "rgba(255,255,255,0.5)",
        fontSize: "13.5px",
        fontWeight: 500,
        textDecoration: "none",
        whiteSpace: "nowrap",
        background: hovered ? "rgba(255,255,255,0.06)" : "transparent",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.07)" : "transparent"}`,
        transition: "all 0.15s",
      }}
    >
      Log In
    </a>
  );
}

function CTAButton() {
  return (
    <motion.a
      href="#"
      whileHover={{ y: -1, boxShadow: "0 1px 0 rgba(255,255,255,0.5) inset, 0 4px 16px rgba(0,0,0,0.35)" }}
      whileTap={{ scale: 0.97 }}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "5px",
        padding: "7px 16px",
        borderRadius: "8px",
        background: "rgba(255,255,255,0.96)",
        color: "#0a0a10",
        fontSize: "13.5px",
        fontWeight: 600,
        textDecoration: "none",
        whiteSpace: "nowrap",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 1px 0 rgba(255,255,255,0.5) inset, 0 2px 10px rgba(0,0,0,0.3)",
      }}
    >
      Get Started <span style={{ opacity: 0.35, fontSize: "11px" }}>→</span>
    </motion.a>
  );
}

function DropdownItem({
  item,
  index,
}: {
  item: (typeof dropdownItems)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  return (
    <motion.a
      href="#"
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.04 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "10px",
        padding: "11px",
        borderRadius: "9px",
        textDecoration: "none",
        background: hovered ? "rgba(255,255,255,0.055)" : "transparent",
        border: `1px solid ${hovered ? "rgba(255,255,255,0.07)" : "transparent"}`,
        transition: "background 0.14s, border-color 0.14s",
      }}
    >
      <div
        style={{
          width: 32,
          height: 32,
          borderRadius: "8px",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
          marginTop: 1,
        }}
      >
        <item.icon size={13} strokeWidth={1.8} color="rgba(255,255,255,0.5)" />
      </div>
      <div>
        <p style={{ fontSize: "12.5px", fontWeight: 600, color: "rgba(255,255,255,0.86)", lineHeight: 1.3 }}>
          {item.label}
        </p>
        <p style={{ fontSize: "11px", color: "rgba(255,255,255,0.34)", marginTop: "3px", lineHeight: 1.5 }}>
          {item.desc}
        </p>
      </div>
    </motion.a>
  );
}