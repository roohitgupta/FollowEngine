"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { BarChart2, Radio, Search, TrendingUp, Zap, Eye } from "lucide-react";

const features = [
  {
    icon: BarChart2,
    label: "Competitor Monitor",
    title: "Track every campaign they launch",
    desc: "Real-time alerts when rivals shift ad spend, change messaging, or enter new channels. Nothing slips through.",
    color: "#00d084",
    accent: "rgba(0,208,132,0.08)",
    number: "01",
  },
  {
    icon: Radio,
    label: "Channel Monitor",
    title: "Decode their content machine",
    desc: "Pinpoint which formats, hooks, and posting cadences are actually driving their growth across YouTube and TikTok.",
    color: "#4285f4",
    accent: "rgba(66,133,244,0.08)",
    number: "02",
  },
  {
    icon: Search,
    label: "Competitor Finder",
    title: "Map your full competitive field",
    desc: "Input a domain — get a complete map of direct and indirect rivals you didn't know existed, built by AI.",
    color: "#a855f7",
    accent: "rgba(168,85,247,0.08)",
    number: "03",
  },
  {
    icon: TrendingUp,
    label: "Keyword Analysis",
    title: "Take their best keywords",
    desc: "See every term they rank for, what they pay per click, and where the gaps are wide open for you to move in.",
    color: "#f59e0b",
    accent: "rgba(245,158,11,0.08)",
    number: "04",
  },
  {
    icon: Zap,
    label: "AI Strategy Summaries",
    title: "Intel, not raw data",
    desc: "AI filters the noise and delivers plain-language summaries of positioning shifts and growth bets — every morning.",
    color: "#00d084",
    accent: "rgba(0,208,132,0.08)",
    number: "05",
  },
  {
    icon: Eye,
    label: "Ad Creative Library",
    title: "Browse every ad they run",
    desc: "Searchable creative library across Meta and Google. Filter by format, date, and platform to spot winning patterns.",
    color: "#06b6d4",
    accent: "rgba(6,182,212,0.08)",
    number: "06",
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

function useIsSmallScreen() {
  const [isSmall, setIsSmall] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 900px)");

    const update = () => setIsSmall(media.matches);
    update();

    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return isSmall;
}

function FeatureCardContent({
  feature,
  index,
}: {
  feature: (typeof features)[0];
  index: number;
}) {
  const Icon = feature.icon;

  return (
    <div
     style={{
  borderRadius: "26px",

  // Important: solid base first, subtle gradient on top.
  // This prevents back cards from showing through the front card.
  background:
    "linear-gradient(135deg, rgba(255,255,255,0.055), rgba(255,255,255,0.018)), #0b0b0d",

  border: "1px solid rgba(255,255,255,0.09)",
  padding: "48px 52px",
  display: "grid",
  gridTemplateColumns: "1fr 1fr",
  gap: "48px",
  alignItems: "center",
  position: "relative",
  overflow: "hidden",
  minHeight: "250px",

  // Keep blur subtle, but card itself is no longer transparent.
  // backdropFilter: "blur(16px)",
  // WebkitBackdropFilter: "blur(16px)",

  boxShadow:
    "0 24px 90px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.07)",

  // Helps prevent blending artifacts between stacked transformed cards.
  isolation: "isolate",
}}
    >
      {/* Accent gradient */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse 60% 85% at 0% 50%, ${feature.accent}, transparent 68%)`,
          pointerEvents: "none",
        }}
      />

      {/* Top shine */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: "8%",
          right: "8%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.22), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Left content */}
      <div style={{ position: "relative", zIndex: 1 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "12px",
            marginBottom: "20px",
          }}
        >
          <div
            style={{
              width: 46,
              height: 46,
              borderRadius: "14px",
              background: `${feature.color}16`,
              border: `1px solid ${feature.color}35`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              boxShadow: `0 0 34px ${feature.color}14`,
            }}
          >
            <Icon size={20} color={feature.color} strokeWidth={1.8} />
          </div>

          <span
            style={{
              fontSize: "11px",
              fontWeight: 750,
              color: feature.color,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
            }}
          >
            {feature.label}
          </span>
        </div>

        <h3
          style={{
            fontSize: "clamp(24px, 2.45vw, 32px)",
            fontWeight: 850,
            color: "#fff",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: "14px",
            maxWidth: "430px",
          }}
        >
          {feature.title}
        </h3>

        <p
          style={{
            fontSize: "14.5px",
            color: "rgba(255,255,255,0.5)",
            lineHeight: 1.72,
            maxWidth: "400px",
          }}
        >
          {feature.desc}
        </p>
      </div>

      {/* Right side */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "flex-end",
          gap: "24px",
        }}
      >
        <div
          style={{
            width: "3px",
            height: "92px",
            borderRadius: "2px",
            background: `linear-gradient(to bottom, ${feature.color}, transparent)`,
            opacity: 0.55,
          }}
        />

        <span
          style={{
            fontSize: "clamp(82px, 8vw, 118px)",
            fontWeight: 950,
            letterSpacing: "-0.06em",
            lineHeight: 1,
            color: feature.color,
            opacity: 0.13,
            userSelect: "none",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {feature.number}
        </span>
      </div>

      {/* Progress dots */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "22px",
          right: "30px",
          display: "flex",
          gap: "5px",
          alignItems: "center",
          zIndex: 2,
        }}
      >
        {features.map((_, j) => (
          <div
            key={j}
            style={{
              width: j === index ? "18px" : "5px",
              height: "5px",
              borderRadius: "999px",
              background:
                j === index ? feature.color : "rgba(255,255,255,0.14)",
              transition: "all 0.3s ease",
            }}
          />
        ))}
      </div>
    </div>
  );
}

function StackedFeatureCard({
  feature,
  index,
  total,
  progress,
}: {
  feature: (typeof features)[0];
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const step = 1 / total;

  const enterStart = index === 0 ? 0 : Math.max(0, (index - 0.82) * step);
  const enterEnd = index === 0 ? 0.001 : Math.max(0.001, (index - 0.08) * step);

  const depthIndex = total - 1 - index;

  const finalY = -depthIndex * 18;
  const finalScale = 1 - depthIndex * 0.035;
  const finalOpacity = 1;

  const y = useTransform(
    progress,
    [enterStart, enterEnd, 1],
    [index === 0 ? 0 : 420, 0, finalY]
  );

  const scale = useTransform(
    progress,
    [enterStart, enterEnd, 1],
    [index === 0 ? 1 : 0.92, 1, finalScale]
  );

  const opacity = useTransform(
    progress,
    [enterStart, enterEnd, 1],
    [index === 0 ? 1 : 0, 1, finalOpacity]
  );

  const rotateX = useTransform(
    progress,
    [enterStart, enterEnd, 1],
    [index === 0 ? 0 : 10, 0, -depthIndex * 0.45]
  );

  const rotateZ = useTransform(
    progress,
    [enterStart, enterEnd, 1],
    [index === 0 ? 0 : 2.5, 0, -depthIndex * 0.18]
  );

  const blur = useTransform(
    progress,
    [enterStart, enterEnd],
    [index === 0 ? "blur(0px)" : "blur(0px)", "blur(0px)"]
  );

  return (
    <motion.div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        top: "50%",
        y,
        scale,
        opacity,
        rotateX,
        rotateZ,
        filter: blur,
        zIndex: index + 1,
        transformPerspective: 1200,
        transformOrigin: "center center",
        willChange: "transform, opacity, filter",
        padding: "0 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        <FeatureCardContent feature={feature} index={index} />
      </div>
    </motion.div>
  );
}

function DesktopStack() {
  const stackRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackRef,
    offset: ["start start", "end end"],
  });

  return (
    <div
      ref={stackRef}
      style={{
        position: "relative",
        height: `${features.length * 82}vh`,
      }}
    >
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          display: "flex",
          alignItems: "center",
          overflow: "hidden",
          perspective: "1200px",
        }}
      >
        {/* Soft background glow inside stack */}
        <motion.div
          aria-hidden
          style={{
            position: "absolute",
            left: "50%",
            top: "50%",
            width: "640px",
            height: "640px",
            borderRadius: "999px",
            transform: "translate(-50%, -50%)",
            background:
              "radial-gradient(circle, rgba(0,208,132,0.08), transparent 68%)",
            filter: "blur(30px)",
            pointerEvents: "none",
          }}
        />

        {/* ── Heading pinned inside the sticky area, top-left ── */}
        <div
          style={{
            position: "absolute",
            top: "132px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "100%",
            maxWidth: "1100px",
            padding: "0 40px",
            zIndex: 20,
            pointerEvents: "none",
          }}
        >
          <p
            style={{
              fontSize: "11.5px",
              fontWeight: 700,
              color: "#00d084",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              marginBottom: "10px",
            }}
          >
            Platform
          </p>
          <h2
            style={{
              fontSize: "clamp(28px, 3.6vw, 44px)",
              fontWeight: 950,
              letterSpacing: "-0.04em",
              lineHeight: 1.06,
              color: "#fff",
              maxWidth: "480px",
              marginBottom: "10px",
            }}
          >
            Follow every<br />growth move.
          </h2>
          <p
            style={{
              fontSize: "14.5px",
              color: "rgba(255,255,255,0.42)",
              maxWidth: "380px",
              lineHeight: 1.65,
            }}
          >
            Six intelligence modules. One platform. Everything you need to
            outgrow your competitors.
          </p>
        </div>

        {features.map((feature, index) => (
          <StackedFeatureCard
            key={feature.label}
            feature={feature}
            index={index}
            total={features.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </div>
  );
}

function MobileCards() {
  return (
    <div
      style={{
        maxWidth: "1100px",
        margin: "0 auto",
        padding: "50px 20px 100px",
        display: "grid",
        gap: "18px",
      }}
    >
      {features.map((feature, index) => (
        <motion.div
          key={feature.label}
          initial={{ opacity: 0, y: 28, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.65, ease }}
        >
          <div
            style={{
              borderRadius: "22px",
              background: "rgba(255,255,255,0.035)",
              border: "1px solid rgba(255,255,255,0.08)",
              padding: "30px 24px",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <div
              aria-hidden
              style={{
                position: "absolute",
                inset: 0,
                background: `radial-gradient(ellipse 70% 80% at 0% 40%, ${feature.accent}, transparent 68%)`,
                pointerEvents: "none",
              }}
            />

            <div style={{ position: "relative", zIndex: 1 }}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "12px",
                  marginBottom: "18px",
                }}
              >
                <div
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: "13px",
                    background: `${feature.color}16`,
                    border: `1px solid ${feature.color}35`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <feature.icon size={20} color={feature.color} strokeWidth={1.8} />
                </div>

                <span
                  style={{
                    fontSize: "11px",
                    fontWeight: 750,
                    color: feature.color,
                    textTransform: "uppercase",
                    letterSpacing: "0.1em",
                  }}
                >
                  {feature.label}
                </span>
              </div>

              <h3
                style={{
                  fontSize: "24px",
                  fontWeight: 850,
                  color: "#fff",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.18,
                  marginBottom: "12px",
                }}
              >
                {feature.title}
              </h3>

              <p
                style={{
                  fontSize: "14.5px",
                  color: "rgba(255,255,255,0.5)",
                  lineHeight: 1.7,
                }}
              >
                {feature.desc}
              </p>

              <span
                style={{
                  position: "absolute",
                  right: 0,
                  bottom: "-8px",
                  fontSize: "72px",
                  fontWeight: 950,
                  letterSpacing: "-0.06em",
                  color: feature.color,
                  opacity: 0.11,
                  lineHeight: 1,
                }}
              >
                {feature.number}
              </span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

export default function Features() {
  const isSmallScreen = useIsSmallScreen();

  return (
    <section
      id="features"
      style={{
        background: "#080808",
        position: "relative",
        overflow: "visible",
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
          width: "600px",
          maxWidth: "80%",
          height: "1px",
          background:
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
          pointerEvents: "none",
        }}
      />

      {/* Soft background */}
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
            "radial-gradient(circle, rgba(0,208,132,0.055), transparent 66%)",
          filter: "blur(42px)",
          pointerEvents: "none",
        }}
      />

      {isSmallScreen ? <MobileCards /> : <DesktopStack />}
    </section>
  );
}