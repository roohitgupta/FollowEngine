"use client";

import {
  useEffect,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
} from "react";
import {
  motion,
  useSpring,
  useTransform,
  useAnimationFrame,
  AnimatePresence,
} from "framer-motion";
import { ArrowRight, TrendingUp, Activity, Eye, Zap, Clock } from "lucide-react";
import dynamic from "next/dynamic";

const Beams = dynamic(() => import("./Beams"), { ssr: false });

// ─── Animation config ─────────────────────────────────────────────────────────
const softEase: [number, number, number, number] = [0.16, 1, 0.3, 1];

const travelTransition = {
  duration: 1.45,
  ease: softEase,
};

const cardSpring = {
  type: "spring" as const,
  stiffness: 62,
  damping: 19,
  mass: 1,
};

// ─── Headline pairs ───────────────────────────────────────────────────────────
const PAIRS = [
  { line1: "Follow Competitors", line2: "Copy What Works" },
  { line1: "Track Every Signal", line2: "Move Before They Do" },
  { line1: "See Their Playbook", line2: "Build Your Edge" },
  { line1: "Monitor Their Ads", line2: "Outspend Smarter" },
];

// ─── Feed data ────────────────────────────────────────────────────────────────
const FEED_ITEMS = [
  {
    channel: "YouTube Video",
    channelColor: "#ff4444",
    channelBg: "rgba(255,68,68,0.12)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    company: "HubSpot",
    title: "Pushed a new B2B content engine angle",
    desc: "The channel shifted toward founder-led marketing education.",
    signalType: "Channel signal",
    delta: "+24%",
    timeAgo: "2m ago",
    isNew: true,
  },
  {
    channel: "Meta Ads",
    channelColor: "#1877f2",
    channelBg: "rgba(24,119,242,0.12)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    company: "Notion",
    title: "Testing migration pain in fresh creatives",
    desc: "New copy clusters around AI notes, shared docs, and onboarding.",
    signalType: "Ad signal",
    delta: "+16%",
    timeAgo: "11m ago",
    isNew: false,
  },
  {
    channel: "Google Search",
    channelColor: "#4285f4",
    channelBg: "rgba(66,133,244,0.12)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
      </svg>
    ),
    company: "Canva",
    title: "Gained ground on brand kit intent",
    desc: "Search movement suggests a stronger template acquisition push.",
    signalType: "Search signal",
    delta: "+18%",
    timeAgo: "23m ago",
    isNew: false,
  },
  {
    channel: "TikTok",
    channelColor: "#00f2ea",
    channelBg: "rgba(0,242,234,0.12)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
      </svg>
    ),
    company: "Shopify",
    title: "Creator content shifted to retail growth",
    desc: "Spike in #shopsmall and checkout-flow creator content.",
    signalType: "Content signal",
    delta: "+42%",
    timeAgo: "38m ago",
    isNew: false,
  },
  {
    channel: "Google Ads",
    channelColor: "#fbbc04",
    channelBg: "rgba(251,188,4,0.12)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
        <path d="M0 12.4l4.16 7.2h8.32L8.32 12.4H0zm12.48 0l-4.16 7.2h8.32l4.16-7.2h-8.32zM8.32 4.4L4.16 11.6h8.32L16.64 4.4H8.32z" />
      </svg>
    ),
    company: "Semrush",
    title: "Doubled down on high-intent SEO audit terms",
    desc: "CPC bids increased 2.3× on 'site audit' and 'rank tracker'.",
    signalType: "Ad signal",
    delta: "+31%",
    timeAgo: "1h ago",
    isNew: false,
  },
  {
    channel: "Meta Ads",
    channelColor: "#1877f2",
    channelBg: "rgba(24,119,242,0.12)",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="13" height="13">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    company: "Monday.com",
    title: "Retargeting workflow abandonment with video",
    desc: "Short-form video ads targeting users who viewed pricing.",
    signalType: "Ad signal",
    delta: "+27%",
    timeAgo: "3h ago",
    isNew: false,
  },
];

const FEED_STATS = [
  { icon: Eye, label: "Watching", value: "47" },
  { icon: Activity, label: "Signals today", value: "183" },
  { icon: Zap, label: "New moves", value: "12" },
];

// ─── Hooks ────────────────────────────────────────────────────────────────────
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

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(1200);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const update = () => setWidth(node.getBoundingClientRect().width);
    update();

    const observer = new ResizeObserver(update);
    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return { ref, width };
}

// ─── Feed card ────────────────────────────────────────────────────────────────
function FeedCard({ item }: { item: (typeof FEED_ITEMS)[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "10px 12px",
        borderRadius: "10px",
        flexShrink: 0,
        background: hovered
          ? "rgba(255,255,255,0.055)"
          : item.isNew
            ? "rgba(0,208,132,0.04)"
            : "rgba(255,255,255,0.022)",
        border: `1px solid ${
          hovered
            ? "rgba(255,255,255,0.1)"
            : item.isNew
              ? "rgba(0,208,132,0.14)"
              : "rgba(255,255,255,0.055)"
        }`,
        borderLeft: `2px solid ${item.channelColor}`,
        position: "relative",
        overflow: "hidden",
        transition: "background 0.18s, border-color 0.18s",
        cursor: "default",
      }}
    >
      {item.isNew && (
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            background:
              "linear-gradient(90deg, transparent 0%, rgba(0,208,132,0.05) 50%, transparent 100%)",
            animation: "shimmer 2.8s linear infinite",
            backgroundSize: "200% 100%",
          }}
        />
      )}

      <div
        style={{
          width: 30,
          height: 30,
          borderRadius: "8px",
          flexShrink: 0,
          background: item.channelBg,
          border: `1px solid ${item.channelColor}30`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: item.channelColor,
        }}
      >
        {item.icon}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "5px",
            marginBottom: "2px",
          }}
        >
          <span
            style={{
              fontSize: "9px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "0.1em",
              color: item.channelColor,
            }}
          >
            {item.channel}
          </span>

          {item.isNew && (
            <span
              style={{
                fontSize: "8px",
                fontWeight: 700,
                color: "#00d084",
                background: "rgba(0,208,132,0.14)",
                border: "1px solid rgba(0,208,132,0.28)",
                padding: "1px 5px",
                borderRadius: "4px",
                textTransform: "uppercase",
              }}
            >
              New
            </span>
          )}
        </div>

        <p
          style={{
            fontSize: "11.5px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.85)",
            lineHeight: 1.3,
            marginBottom: "1px",
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          <span style={{ color: "rgba(255,255,255,0.45)", fontWeight: 500 }}>
            {item.company}
          </span>{" "}
          — {item.title}
        </p>

        <p
          style={{
            fontSize: "10.5px",
            color: "rgba(255,255,255,0.3)",
            lineHeight: 1.4,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          {item.desc}
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "flex-end",
          gap: "4px",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "3px",
            padding: "3px 7px",
            borderRadius: "6px",
            background: "rgba(0,208,132,0.1)",
            border: "1px solid rgba(0,208,132,0.2)",
          }}
        >
          <TrendingUp size={9} color="#00d084" strokeWidth={2.5} />
          <span style={{ fontSize: "11px", fontWeight: 700, color: "#00d084" }}>
            {item.delta}
          </span>
        </div>

        <span
          style={{
            fontSize: "9.5px",
            color: "rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            gap: "3px",
          }}
        >
          <Clock size={8} strokeWidth={2} color="rgba(255,255,255,0.2)" />
          {item.timeAgo}
        </span>
      </div>
    </div>
  );
}

// ─── Auto-scroll feed ─────────────────────────────────────────────────────────
function IntelFeed() {
  const trackRef = useRef<HTMLDivElement>(null);
  const offset = useRef(0);
  const paused = useRef(false);
  const items = [...FEED_ITEMS, ...FEED_ITEMS];

  useAnimationFrame(() => {
    const el = trackRef.current;
    if (!el || paused.current) return;

    const half = el.scrollHeight / 2;
    offset.current = (offset.current + 0.5) % half;
    el.style.transform = `translateY(-${offset.current}px)`;
  });

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        height: "240px",
        overflow: "hidden",
      }}
      onMouseEnter={() => {
        paused.current = true;
      }}
      onMouseLeave={() => {
        paused.current = false;
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "48px",
          zIndex: 10,
          background:
            "linear-gradient(to bottom, rgba(7,7,10,0.96), transparent)",
          pointerEvents: "none",
        }}
      />

      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "48px",
          zIndex: 10,
          background:
            "linear-gradient(to top, rgba(7,7,10,0.96), transparent)",
          pointerEvents: "none",
        }}
      />

      <div
        ref={trackRef}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "5px",
          willChange: "transform",
        }}
      >
        {items.map((item, i) => (
          <FeedCard key={i} item={item} />
        ))}
      </div>
    </div>
  );
}

// ─── Feed container ───────────────────────────────────────────────────────────
function IntelFeedContainer() {
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => t + 1), 4200);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{
        width: "100%",
        borderRadius: "16px",
        background: "rgba(7,7,10,0.86)",
        border: "1px solid rgba(255,255,255,0.09)",
        backdropFilter: "blur(28px)",
        WebkitBackdropFilter: "blur(28px)",
        boxShadow:
          "0 0 0 0.5px rgba(255,255,255,0.06), 0 38px 90px rgba(0,0,0,0.7), 0 0 80px rgba(0,208,132,0.07)",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "11px 14px",
          borderBottom: "1px solid rgba(255,255,255,0.06)",
          background: "rgba(255,255,255,0.02)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              position: "relative",
              display: "flex",
              width: 7,
              height: 7,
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
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#00d084",
                display: "block",
              }}
            />
          </span>

          <span
            style={{
              fontSize: "11px",
              fontWeight: 600,
              color: "rgba(255,255,255,0.65)",
            }}
          >
            Intelligence Feed
          </span>

          <span
            style={{
              fontSize: "9.5px",
              fontWeight: 700,
              color: "#00d084",
              background: "rgba(0,208,132,0.1)",
              border: "1px solid rgba(0,208,132,0.22)",
              padding: "1px 6px",
              borderRadius: "4px",
              textTransform: "uppercase",
              letterSpacing: "0.06em",
            }}
          >
            Live
          </span>
        </div>

        <div style={{ display: "flex", gap: "5px" }}>
          {FEED_STATS.map((s) => (
            <div
              key={s.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "4px",
                padding: "3px 8px",
                borderRadius: "6px",
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
              }}
            >
              <s.icon size={9} strokeWidth={2} color="rgba(255,255,255,0.32)" />
              <span
                style={{
                  fontSize: "10.5px",
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.68)",
                }}
              >
                {s.value}
              </span>
              <span
                style={{
                  fontSize: "9.5px",
                  color: "rgba(255,255,255,0.25)",
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div style={{ padding: "8px 10px 10px" }}>
        <IntelFeed />
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "9px 14px",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          background: "rgba(255,255,255,0.01)",
        }}
      >
        <span
          style={{
            fontSize: "10px",
            color: "rgba(255,255,255,0.2)",
            display: "flex",
            alignItems: "center",
            gap: "4px",
          }}
        >
          <Activity size={9} strokeWidth={2} color="rgba(255,255,255,0.2)" />
          Updated {tick === 0 ? "just now" : `${tick * 4}s ago`}
        </span>

        <a
          href="#"
          style={{
            fontSize: "10.5px",
            fontWeight: 600,
            color: "rgba(255,255,255,0.35)",
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "3px",
            transition: "color 0.15s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.color = "rgba(255,255,255,0.72)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.color = "rgba(255,255,255,0.35)";
          }}
        >
          View all signals <ArrowRight size={9} strokeWidth={2.5} />
        </a>
      </div>
    </div>
  );
}

// ─── Word-by-word blur reveal line ────────────────────────────────────────────
function BlurLine({
  text,
  color,
  fontSize,
  delay = 0,
  align = "center",
}: {
  text: string;
  color: string;
  fontSize: string;
  delay?: number;
  align?: "center" | "left";
}) {
  const words = text.split(" ");

  return (
    <div
      style={{
        display: "flex",
        justifyContent: align === "center" ? "center" : "flex-start",
        gap: "0.24em",
        flexWrap: "nowrap",
      }}
    >
      {words.map((word, i) => (
        <motion.span
          key={`${word}-${i}`}
          initial={{ opacity: 0, y: 42, filter: "blur(16px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          exit={{ opacity: 0, y: -28, filter: "blur(12px)" }}
          transition={{
            duration: 0.86,
            delay: delay + i * 0.105,
            ease: softEase,
          }}
          style={{
            display: "inline-block",
            fontSize,
            fontWeight: 900,
            lineHeight: 1.04,
            letterSpacing: "-0.04em",
            color,
            whiteSpace: "nowrap",
            textShadow:
              color === "#ffffff"
                ? "0 22px 80px rgba(255,255,255,0.16)"
                : "none",
            willChange: "transform, opacity, filter",
          }}
        >
          {word}
        </motion.span>
      ))}
    </div>
  );
}

// ─── Cycling headline ─────────────────────────────────────────────────────────
function CyclingHeadline({
  fontSize,
  align,
}: {
  fontSize: string;
  align: "center" | "left";
}) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % PAIRS.length), 3800);
    return () => clearInterval(id);
  }, []);

  const pair = PAIRS[index];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: align === "center" ? "center" : "flex-start",
        gap: "5px",
      }}
    >
      <AnimatePresence mode="wait">
        <BlurLine
          key={`line-1-${index}`}
          text={pair.line1}
          color="#ffffff"
          fontSize={fontSize}
          delay={0}
          align={align}
        />
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <BlurLine
          key={`line-2-${index}`}
          text={pair.line2}
          color="rgba(255,255,255,0.23)"
          fontSize={fontSize}
          delay={0.08}
          align={align}
        />
      </AnimatePresence>
    </div>
  );
}

// ─── Parallax card wrapper ────────────────────────────────────────────────────
function ParallaxCard({ children }: { children: ReactNode }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glow, setGlow] = useState({ x: 50, y: 50 });

  const rawX = useSpring(0, { stiffness: 90, damping: 20 });
  const rawY = useSpring(0, { stiffness: 90, damping: 20 });

  const rotateY = useTransform(rawX, [-1, 1], [-4, 4]);
  const rotateX = useTransform(rawY, [-1, 1], [3.5, -3.5]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = cardRef.current?.getBoundingClientRect();
    if (!r) return;

    rawX.set(((e.clientX - r.left) / r.width) * 2 - 1);
    rawY.set(((e.clientY - r.top) / r.height) * 2 - 1);

    setGlow({
      x: ((e.clientX - r.left) / r.width) * 100,
      y: ((e.clientY - r.top) / r.height) * 100,
    });
  };

  const onLeave = () => {
    rawX.set(0);
    rawY.set(0);
    setGlow({ x: 50, y: 50 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{
        width: "100%",
        perspective: "1200px",
      }}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          willChange: "transform",
          position: "relative",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            zIndex: 5,
            pointerEvents: "none",
            borderRadius: "16px",
            background: `radial-gradient(circle 260px at ${glow.x}% ${glow.y}%, rgba(255,255,255,0.075), transparent 65%)`,
          }}
        />

        {children}
      </motion.div>
    </div>
  );
}

// ─── Hero copy ────────────────────────────────────────────────────────────────
function HeroCopy({
  isSmallScreen,
  isSplit = false,
}: {
  isSmallScreen: boolean;
  isSplit?: boolean;
}) {
  const headlineFont = isSmallScreen
    ? "clamp(42px, 12vw, 68px)"
    : isSplit
      ? "clamp(48px, 5.4vw, 74px)"
      : "clamp(58px, 6.8vw, 90px)";

  return (
    <motion.div
      initial={false}
      animate={{
        alignItems: isSplit ? "flex-start" : "center",
      }}
      transition={travelTransition}
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: isSplit ? "flex-start" : "center",
        textAlign: isSplit ? "left" : "center",
      }}
    >
      <div
        style={{
          width: "100%",
          perspective: "1200px",
        }}
      >
        <motion.div
          initial={false}
          animate={{
            rotateY: isSplit ? -10 : 0,
            rotateZ: isSplit ? -0.25 : 0,
          }}
          transition={travelTransition}
          style={{
            width: "100%",
            transformStyle: "preserve-3d",
            transformOrigin: isSplit ? "left center" : "center center",
            willChange: "transform",
          }}
        >
          <CyclingHeadline
            fontSize={headlineFont}
            align={isSplit ? "left" : "center"}
          />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{ duration: 0.72, delay: 0.72, ease: softEase }}
        style={{
          fontSize: "16px",
          color: "rgba(255,255,255,0.54)",
          lineHeight: 1.68,
          maxWidth: isSplit ? "500px" : "560px",
          marginTop: "26px",
          marginBottom: "30px",
        }}
      >
        FollowEngine captures competitor growth signals and turns them into
        marketing moves you can study, adapt, and test.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
        animate={{
          opacity: 1,
          y: 0,
          filter: "blur(0px)",
        }}
        transition={{ duration: 0.72, delay: 0.9, ease: softEase }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          justifyContent: isSplit ? "flex-start" : "center",
        }}
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.035, y: -2 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "13px 26px",
            borderRadius: "9999px",
            background: "#fff",
            color: "#000",
            fontSize: "14.5px",
            fontWeight: 650,
            textDecoration: "none",
            boxShadow:
              "0 10px 34px rgba(255,255,255,0.12), 0 5px 24px rgba(0,0,0,0.45)",
          }}
        >
          Start Following <ArrowRight size={15} strokeWidth={2.5} />
        </motion.a>

        <motion.a
          href="#"
          whileHover={{ scale: 1.035, y: -2 }}
          whileTap={{ scale: 0.97 }}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            padding: "13px 26px",
            borderRadius: "9999px",
            background: "rgba(255,255,255,0.07)",
            backdropFilter: "blur(10px)",
            border: "1px solid rgba(255,255,255,0.16)",
            color: "rgba(255,255,255,0.8)",
            fontSize: "14.5px",
            fontWeight: 500,
            textDecoration: "none",
          }}
        >
          View Competitors
        </motion.a>
      </motion.div>
    </motion.div>
  );
}

// ─── Desktop cinematic stage ──────────────────────────────────────────────────
function DesktopHeroStage({ isSplit }: { isSplit: boolean }) {
  const { ref: stageRef, width: stageWidth } = useElementWidth<HTMLDivElement>();

  /*
    Important:
    The text box width is fixed across both states.
    Only transform:x changes.
    This is what makes the text visibly travel instead of feeling like layout changed.
  */
  const textBoxWidth = Math.min(780, Math.max(660, stageWidth * 0.62));
  const travelX = Math.min(340, Math.max(270, stageWidth * 0.255));

  return (
    <div
      ref={stageRef}
      style={{
        position: "relative",
        width: "100%",
        minHeight: "540px",
        marginBottom: "34px",
      }}
    >
      {/* Motion trail behind the travelling text */}
      <AnimatePresence>
        {isSplit && (
          <motion.div
            key="text-travel-trail"
            initial={{
              opacity: 0,
              x: -80,
              scaleX: 0.4,
            }}
            animate={{
              opacity: [0, 0.55, 0],
              x: [-80, travelX * 0.45, travelX + 70],
              scaleX: [0.4, 1.2, 0.55],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 1.35,
              ease: softEase,
            }}
            style={{
              position: "absolute",
              top: "39%",
              left: "50%",
              width: "360px",
              height: "150px",
              borderRadius: "999px",
              background:
                "linear-gradient(90deg, transparent, rgba(255,255,255,0.18), rgba(0,208,132,0.16), transparent)",
              filter: "blur(34px)",
              pointerEvents: "none",
              zIndex: 3,
              transformOrigin: "center",
            }}
          />
        )}
      </AnimatePresence>

      {/* Left intelligence card */}
      <motion.div
        initial={false}
        animate={{
          opacity: isSplit ? 1 : 0,
          x: isSplit ? 0 : -150,
          y: "-50%",
          rotateY: isSplit ? 7 : 34,
          rotateX: isSplit ? 0 : 8,
          rotateZ: isSplit ? -1 : -5,
          scale: isSplit ? 1 : 0.82,
          filter: isSplit ? "blur(0px)" : "blur(18px)",
        }}
        transition={{
          ...cardSpring,
          delay: isSplit ? 0.14 : 0,
        }}
        style={{
          position: "absolute",
          left: 0,
          top: "50%",
          width: "45%",
          zIndex: 4,
          transformPerspective: 1200,
          transformOrigin: "left center",
          pointerEvents: isSplit ? "auto" : "none",
          willChange: "transform, opacity, filter",
        }}
      >
        <motion.div
          animate={{
            boxShadow: isSplit
              ? "44px 32px 90px rgba(0,0,0,0.42)"
              : "0px 0px 0px rgba(0,0,0,0)",
          }}
          transition={cardSpring}
          style={{
            borderRadius: "18px",
            transformStyle: "preserve-3d",
          }}
        >
          <ParallaxCard>
            <IntelFeedContainer />
          </ParallaxCard>
        </motion.div>
      </motion.div>

      {/* Text group: fixed box + transform-only travel */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 7,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          pointerEvents: "none",
        }}
      >
        <motion.div
          initial={false}
          animate={{
            x: isSplit ? travelX : 0,
          }}
          transition={travelTransition}
          style={{
            width: textBoxWidth,
            pointerEvents: "auto",
            willChange: "transform",
          }}
        >
          <motion.div
            initial={false}
            animate={{
              rotateY: isSplit ? -15 : 0,
              rotateZ: isSplit ? -0.35 : 0,
            }}
            transition={travelTransition}
            style={{
              width: "100%",
              transformPerspective: 1200,
              transformStyle: "preserve-3d",
              transformOrigin: "center center",
              willChange: "transform",
            }}
          >
            <HeroCopy isSmallScreen={false} isSplit={isSplit} />
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

// ─── Mobile stage ─────────────────────────────────────────────────────────────
function MobileHeroStage({ isSplit }: { isSplit: boolean }) {
  return (
    <div
      style={{
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "34px",
        marginBottom: "36px",
      }}
    >
      <HeroCopy isSmallScreen isSplit={false} />

      <AnimatePresence>
        {isSplit && (
          <motion.div
            key="mobile-feed-card"
            initial={{
              opacity: 0,
              y: 42,
              rotateX: 14,
              rotateY: 0,
              scale: 0.92,
              filter: "blur(14px)",
            }}
            animate={{
              opacity: 1,
              y: 0,
              rotateX: 0,
              rotateY: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            exit={{
              opacity: 0,
              y: 34,
              scale: 0.94,
            }}
            transition={{ duration: 0.9, ease: softEase }}
            style={{
              width: "100%",
              maxWidth: "560px",
              transformPerspective: 1000,
              transformOrigin: "center top",
            }}
          >
            <ParallaxCard>
              <IntelFeedContainer />
            </ParallaxCard>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Hero ─────────────────────────────────────────────────────────────────────
export default function Hero() {
  const [isSplit, setIsSplit] = useState(false);
  const isSmallScreen = useIsSmallScreen();

  useEffect(() => {
    const timer = setTimeout(() => setIsSplit(true), 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        background: "#000",
      }}
    >
      {/* Background beams */}
      <div aria-hidden style={{ position: "absolute", inset: 0, zIndex: 0 }}>
        <Beams
          beamWidth={3}
          beamHeight={30}
          beamNumber={20}
          lightColor="#ffffff"
          speed={2}
          noiseIntensity={1.75}
          scale={0.2}
          rotation={30}
        />
      </div>

      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.54) 0%, rgba(0,0,0,0.22) 42%, rgba(0,0,0,0.78) 100%)",
        }}
      />

      <motion.div
        aria-hidden
        animate={{
          opacity: isSplit ? 1 : 0.72,
          scale: isSplit ? 1.08 : 1,
        }}
        transition={{ duration: 1.2, ease: softEase }}
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 2,
          pointerEvents: "none",
          background:
            "radial-gradient(ellipse 55% 34% at 50% 0%, rgba(0,208,132,0.11) 0%, transparent 66%), radial-gradient(circle 520px at 50% 52%, rgba(255,255,255,0.045), transparent 70%)",
        }}
      />

      <motion.div
        aria-hidden
        animate={{
          opacity: isSplit ? 1 : 0,
          x: isSplit ? -120 : 0,
        }}
        transition={{ duration: 1.1, ease: softEase }}
        style={{
          position: "absolute",
          top: "22%",
          left: "12%",
          width: "430px",
          height: "430px",
          borderRadius: "999px",
          background: "rgba(0,208,132,0.08)",
          filter: "blur(90px)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <motion.div
        aria-hidden
        animate={{
          opacity: isSplit ? 1 : 0,
          x: isSplit ? 130 : 0,
        }}
        transition={{ duration: 1.1, ease: softEase }}
        style={{
          position: "absolute",
          top: "24%",
          right: "7%",
          width: "520px",
          height: "520px",
          borderRadius: "999px",
          background: "rgba(255,255,255,0.045)",
          filter: "blur(100px)",
          zIndex: 2,
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 10,
          width: "100%",
          maxWidth: "1240px",
          margin: "0 auto",
          padding: isSmallScreen ? "90px 20px 70px" : "108px 40px 60px",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 12, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.65, ease: softEase }}
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            padding: "6px 14px",
            borderRadius: "9999px",
            background: "rgba(255,255,255,0.06)",
            border: "1px solid rgba(255,255,255,0.12)",
            backdropFilter: "blur(10px)",
            marginBottom: isSmallScreen ? "14px" : "0px",
            boxShadow: "0 16px 60px rgba(0,0,0,0.28)",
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
              fontSize: "12.5px",
              fontWeight: 500,
              color: "rgba(255,255,255,0.72)",
              letterSpacing: "0.03em",
            }}
          >
            Competitor Growth Intelligence
          </span>
        </motion.div>

        {isSmallScreen ? (
          <MobileHeroStage isSplit={isSplit} />
        ) : (
          <DesktopHeroStage isSplit={isSplit} />
        )}
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.1, duration: 1 }}
        style={{
          position: "absolute",
          bottom: "28px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 10,
        }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          style={{
            width: "1px",
            height: "32px",
            borderRadius: "1px",
            background:
              "linear-gradient(to bottom, rgba(255,255,255,0.22), transparent)",
          }}
        />
      </motion.div>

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

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }
      `}</style>
    </section>
  );
}