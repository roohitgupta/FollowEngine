"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  BarChart3,
  Megaphone,
  Radio,
  ShieldCheck,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";

type Stat = {
  value: number;
  suffix: string;
  label: string;
  sub: string;
  icon: LucideIcon;
  color: string;
  glow: string;
};

const stats: Stat[] = [
  {
    value: 50,
    suffix: "M+",
    label: "Keywords Tracked",
    sub: "Across search demand, ranking shifts, and intent movement",
    icon: BarChart3,
    color: "#00d084",
    glow: "rgba(0,208,132,0.22)",
  },
  {
    value: 12,
    suffix: "K+",
    label: "Ad Campaigns Analyzed",
    sub: "Meta, Google, YouTube, and competitor creative signals",
    icon: Megaphone,
    color: "#4285f4",
    glow: "rgba(66,133,244,0.22)",
  },
  {
    value: 4,
    suffix: "",
    label: "Channels Monitored",
    sub: "Paid ads, search, video, and social content intelligence",
    icon: Radio,
    color: "#a855f7",
    glow: "rgba(168,85,247,0.22)",
  },
  {
    value: 98,
    suffix: "%",
    label: "Uptime SLA",
    sub: "Reliable monitoring layer for always-on growth tracking",
    icon: ShieldCheck,
    color: "#06b6d4",
    glow: "rgba(6,182,212,0.22)",
  },
];

function CountUp({
  to,
  suffix,
  inView,
}: {
  to: number;
  suffix: string;
  inView: boolean;
}) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;

    let frame = 0;
    const duration = 1650;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);

      setVal(eased * to);

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [inView, to]);

  const formatted =
    to < 10 && suffix
      ? val.toFixed(1)
      : Math.round(val).toLocaleString("en-US");

  return (
    <>
      {formatted}
      {suffix}
    </>
  );
}

function StatCard({
  stat,
  index,
  inView,
}: {
  stat: Stat;
  index: number;
  inView: boolean;
}) {
  const Icon = stat.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96, filter: "blur(12px)" }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }
          : undefined
      }
      transition={{
        duration: 0.65,
        delay: index * 0.09,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{
        y: -8,
        scale: 1.015,
        transition: { duration: 0.25 },
      }}
      style={{
        position: "relative",
        minHeight: "260px",
        padding: "28px",
        borderRadius: "26px",
        overflow: "hidden",
        background:
          "linear-gradient(145deg, rgba(255,255,255,0.075), rgba(255,255,255,0.026)), #0b0b0d",
        border: "1px solid rgba(255,255,255,0.09)",
        boxShadow:
          "0 30px 90px rgba(0,0,0,0.46), inset 0 1px 0 rgba(255,255,255,0.08)",
        isolation: "isolate",
      }}
    >
      {/* Colored glow */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: "-1px",
          background: `radial-gradient(circle 260px at 20% 0%, ${stat.glow}, transparent 62%)`,
          opacity: 0.85,
          pointerEvents: "none",
          zIndex: -2,
        }}
      />

      {/* Dark bottom depth */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "45%",
          background:
            "linear-gradient(to top, rgba(0,0,0,0.5), transparent)",
          pointerEvents: "none",
          zIndex: -1,
        }}
      />

      {/* Top shine */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: "12%",
          right: "12%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.26), transparent)",
        }}
      />

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "38px",
        }}
      >
        <div
          style={{
            width: 48,
            height: 48,
            borderRadius: "15px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: `${stat.color}16`,
            border: `1px solid ${stat.color}38`,
            boxShadow: `0 0 38px ${stat.glow}`,
          }}
        >
          <Icon size={21} color={stat.color} strokeWidth={1.8} />
        </div>

        <div
          style={{
            width: 34,
            height: 34,
            borderRadius: "999px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "rgba(255,255,255,0.045)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          <ArrowUpRight
            size={15}
            color="rgba(255,255,255,0.42)"
            strokeWidth={2}
          />
        </div>
      </div>

      <div
        style={{
          fontSize: "clamp(46px, 5vw, 64px)",
          fontWeight: 950,
          letterSpacing: "-0.06em",
          lineHeight: 0.95,
          color: "#fff",
          marginBottom: "14px",
        }}
      >
        <span
          style={{
            background: `linear-gradient(135deg, #ffffff 0%, ${stat.color} 90%)`,
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          <CountUp to={stat.value} suffix={stat.suffix} inView={inView} />
        </span>
      </div>

      <h3
        style={{
          fontSize: "16px",
          fontWeight: 750,
          color: "rgba(255,255,255,0.88)",
          marginBottom: "10px",
          letterSpacing: "-0.01em",
        }}
      >
        {stat.label}
      </h3>

      <p
        style={{
          fontSize: "13.5px",
          lineHeight: 1.65,
          color: "rgba(255,255,255,0.42)",
          maxWidth: "260px",
        }}
      >
        {stat.sub}
      </p>

      {/* Bottom accent line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: "28px",
          right: "28px",
          bottom: 0,
          height: "2px",
          background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
          opacity: 0.55,
        }}
      />
    </motion.div>
  );
}

export default function SocialProof() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-12%" });

  return (
    <section
      style={{
        padding: "120px 24px",
        background: "#080808",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Top separator */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: "50%",
          transform: "translateX(-50%)",
          width: "620px",
          maxWidth: "82%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent)",
        }}
      />

      {/* Background glows */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: "8%",
          left: "50%",
          width: "760px",
          height: "760px",
          transform: "translateX(-50%)",
          borderRadius: "999px",
          background:
            "radial-gradient(circle, rgba(0,208,132,0.075), transparent 66%)",
          filter: "blur(44px)",
          pointerEvents: "none",
        }}
      />

      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-260px",
          right: "-180px",
          width: "540px",
          height: "540px",
          borderRadius: "999px",
          background:
            "radial-gradient(circle, rgba(66,133,244,0.08), transparent 64%)",
          filter: "blur(34px)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle grid */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.2,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(circle at center, black, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1120px",
          margin: "0 auto",
          position: "relative",
          zIndex: 2,
        }}
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          style={{
            marginBottom: "58px",
            display: "grid",
            gridTemplateColumns: "1.2fr 0.8fr",
            gap: "40px",
            alignItems: "end",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "11.5px",
                fontWeight: 750,
                color: "#00d084",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                marginBottom: "15px",
              }}
            >
              Proof in motion
            </p>

            <h2
              style={{
                fontSize: "clamp(34px, 5vw, 62px)",
                fontWeight: 950,
                letterSpacing: "-0.05em",
                lineHeight: 1.02,
                color: "#fff",
                marginBottom: "18px",
                maxWidth: "640px",
              }}
            >
              Stop guessing.
              <br />
              Start copying signals.
            </h2>

            <p
              style={{
                fontSize: "15.5px",
                color: "rgba(255,255,255,0.48)",
                maxWidth: "465px",
                lineHeight: 1.72,
              }}
            >
              Real-time competitor intelligence built for teams who want to
              see what is working, understand why it is working, and move
              faster.
            </p>
          </div>

          <div
            style={{
              justifySelf: "end",
              width: "100%",
              maxWidth: "310px",
              borderRadius: "22px",
              padding: "18px",
              background:
                "linear-gradient(135deg, rgba(0,208,132,0.12), rgba(255,255,255,0.035)), #0b0b0d",
              border: "1px solid rgba(255,255,255,0.09)",
              boxShadow:
                "0 24px 80px rgba(0,0,0,0.36), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                marginBottom: "12px",
              }}
            >
              <span
                style={{
                  position: "relative",
                  display: "flex",
                  width: 8,
                  height: 8,
                }}
              >
                <span
                  style={{
                    position: "absolute",
                    inset: 0,
                    borderRadius: "50%",
                    background: "rgba(0,208,132,0.7)",
                    animation: "ping 1.5s ease-in-out infinite",
                  }}
                />
                <span
                  style={{
                    position: "relative",
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: "#00d084",
                    display: "block",
                  }}
                />
              </span>

              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 750,
                  color: "rgba(255,255,255,0.7)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Live signal layer
              </span>
            </div>

            <p
              style={{
                fontSize: "13.5px",
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.6,
              }}
            >
              Monitoring competitor activity across search, ads, content, and
              channel movement.
            </p>
          </div>
        </motion.div>

        {/* Stats row */}
        <div
          ref={ref}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
            gap: "16px",
          }}
        >
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              stat={stat}
              index={index}
              inView={inView}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes ping {
          0%, 100% {
            transform: scale(1);
            opacity: .75;
          }

          50% {
            transform: scale(2.2);
            opacity: 0;
          }
        }

        @media (max-width: 980px) {
          section div[style*="repeat(4"] {
            grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
          }
        }

        @media (max-width: 720px) {
          section {
            padding: 88px 18px !important;
          }

          section div[style*="grid-template-columns: 1.2fr"] {
            grid-template-columns: 1fr !important;
          }

          section div[style*="justify-self: end"] {
            justify-self: start !important;
          }

          section div[style*="repeat(4"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}