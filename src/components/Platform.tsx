"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type Channel = {
  name: string;
  icon: ReactNode;
  color: string;
  metrics: string[];
  desc: string;
};

const channels: Channel[] = [
  {
    name: "YouTube",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
    color: "#ff4444",
    metrics: ["Video views", "Subscriber growth"],
    desc: "Track which video formats and hooks drive subscriber growth for any channel.",
  },
  {
    name: "TikTok",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.34 6.34 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07z" />
      </svg>
    ),
    color: "#00f2ea",
    metrics: ["View velocity", "Trend adoption"],
    desc: "Monitor viral content patterns and trending formats before they peak.",
  },
  {
    name: "Google Search",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z" />
      </svg>
    ),
    color: "#4285f4",
    metrics: ["Keyword rankings", "SERP features"],
    desc: "Monitor organic search rankings, content strategies, and keyword movements.",
  },
  {
    name: "Meta Ads",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    color: "#1877f2",
    metrics: ["Active creatives", "Spend signals"],
    desc: "Spy on every Facebook and Instagram ad your competitors run right now.",
  },
  {
    name: "Google Ads",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
        <path d="M0 12.4l4.16 7.2h8.32L8.32 12.4H0zm12.48 0l-4.16 7.2h8.32l4.16-7.2h-8.32zM8.32 4.4L4.16 11.6h8.32L16.64 4.4H8.32z" />
      </svg>
    ),
    color: "#fbbc04",
    metrics: ["Bidding strategy", "Ad copy shifts"],
    desc: "Uncover PPC strategies, ad copy patterns, and keyword bidding moves.",
  },
];

const smooth = [0.16, 1, 0.3, 1] as const;

function useIsCompact() {
  const [compact, setCompact] = useState(false);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 1050px)");

    const update = () => setCompact(media.matches);
    update();

    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  return compact;
}

function SignalBars({
  color,
  active,
  compact,
}: {
  color: string;
  active: boolean;
  compact: boolean;
}) {
  const bars = [42, 68, 52, 86, 64, 92, 72, 82];

  return (
    <div
      style={{
        display: "flex",
        alignItems: "end",
        gap: active ? "6px" : "4px",
        height: active ? "54px" : "40px",
        marginTop: active ? "28px" : "22px",
        marginBottom: active ? "28px" : "22px",
        transition: "all 520ms cubic-bezier(0.16, 1, 0.3, 1)",
        overflow: "hidden",
      }}
    >
      {bars.map((height, index) => (
        <span
          key={index}
          style={{
            width: active ? "20px" : compact ? "14px" : "9px",
            height: `${height}%`,
            minHeight: "10px",
            borderRadius: "999px",
            background:
              index === 5
                ? color
                : `${color}${active ? "55" : "32"}`,
            boxShadow:
              active && index === 5 ? `0 0 24px ${color}70` : "none",
            transition:
              "width 620ms cubic-bezier(0.16, 1, 0.3, 1), background 320ms ease, box-shadow 320ms ease",
          }}
        />
      ))}
    </div>
  );
}

function ChannelCard({
  channel,
  index,
  hoveredIndex,
  setHoveredIndex,
  inView,
  isCompact,
}: {
  channel: Channel;
  index: number;
  hoveredIndex: number | null;
  setHoveredIndex: (index: number | null) => void;
  inView: boolean;
  isCompact: boolean;
}) {
  const hasHover = hoveredIndex !== null;
  const isActive = hoveredIndex === index;
  const isCompressed = hasHover && !isActive && !isCompact;

  return (
    <motion.div
      tabIndex={0}
      onMouseEnter={() => {
        if (!isCompact) setHoveredIndex(index);
      }}
      onFocus={() => {
        if (!isCompact) setHoveredIndex(index);
      }}
      onBlur={() => {
        if (!isCompact) setHoveredIndex(null);
      }}
      initial={{ opacity: 0, y: 30, filter: "blur(12px)" }}
      animate={
        inView
          ? {
              opacity: isCompressed ? 0.78 : 1,
              y: 0,
              filter: "blur(0px)",
            }
          : undefined
      }
      transition={{
        duration: 0.58,
        delay: index * 0.075,
        ease: smooth,
      }}
      style={{
        flexGrow: isCompact ? undefined : isActive ? 2.45 : hasHover ? 0.78 : 1,
        flexShrink: 1,
        flexBasis: isCompact ? undefined : 0,
        minWidth: isCompact ? undefined : 0,
        minHeight: isCompact ? "290px" : "410px",
        padding: isCompact ? "26px" : isActive ? "32px" : "24px",
        borderRadius: "28px",
        background: isActive
          ? `linear-gradient(145deg, ${channel.color}16, rgba(255,255,255,0.05)), #0b0b0d`
          : "linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.024)), #0b0b0d",
        border: isActive
          ? `1px solid ${channel.color}5c`
          : "1px solid rgba(255,255,255,0.085)",
        boxShadow: isActive
          ? `0 38px 110px rgba(0,0,0,0.5), 0 0 76px ${channel.color}18, inset 0 1px 0 rgba(255,255,255,0.09)`
          : "0 24px 80px rgba(0,0,0,0.36), inset 0 1px 0 rgba(255,255,255,0.07)",
        cursor: isCompact ? "default" : "pointer",
        position: "relative",
        overflow: "hidden",
        isolation: "isolate",
        transform: isActive ? "translateY(-8px)" : "translateY(0)",
        outline: "none",
        transition:
          "flex-grow 850ms cubic-bezier(0.16, 1, 0.3, 1), padding 720ms cubic-bezier(0.16, 1, 0.3, 1), transform 420ms cubic-bezier(0.16, 1, 0.3, 1), border-color 360ms ease, background 360ms ease, box-shadow 420ms ease, opacity 320ms ease",
      }}
    >
      {/* Background accent */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle 360px at 18% 0%, ${channel.color}28, transparent 66%)`,
          opacity: isActive ? 1 : isCompressed ? 0.38 : 0.55,
          pointerEvents: "none",
          zIndex: -2,
          transition: "opacity 360ms ease",
        }}
      />

      {/* Bottom dark depth */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: "52%",
          background: "linear-gradient(to top, rgba(0,0,0,0.62), transparent)",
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
            "linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent)",
        }}
      />

      {/* Active side glow line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          left: 0,
          top: "18%",
          bottom: "18%",
          width: "2px",
          borderRadius: "999px",
          background: channel.color,
          opacity: isActive ? 0.8 : 0,
          boxShadow: `0 0 28px ${channel.color}`,
          transition: "opacity 360ms ease",
        }}
      />

      <div
        style={{
          height: "100%",
          minWidth: 0,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <div>
          {/* Header */}
          <div
            style={{
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "12px",
              marginBottom: isActive || isCompact ? "30px" : "24px",
              transition: "margin-bottom 520ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <div
              style={{
                width: isActive ? 56 : 46,
                height: isActive ? 56 : 46,
                borderRadius: isActive ? "18px" : "15px",
                background: `${channel.color}16`,
                border: `1px solid ${channel.color}3d`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                color: channel.color,
                flexShrink: 0,
                boxShadow: isActive ? `0 0 46px ${channel.color}26` : "none",
                transition:
                  "all 620ms cubic-bezier(0.16, 1, 0.3, 1)",
              }}
            >
              {channel.icon}
            </div>

            <div
              style={{
                width: 34,
                height: 34,
                borderRadius: "999px",
                background: "rgba(255,255,255,0.045)",
                border: "1px solid rgba(255,255,255,0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
                opacity: isCompressed ? 0.45 : 1,
                transform: isActive ? "rotate(0deg)" : "rotate(-10deg)",
                transition: "all 320ms ease",
              }}
            >
              <ArrowUpRight
                size={15}
                color={isActive ? channel.color : "rgba(255,255,255,0.42)"}
                strokeWidth={2}
              />
            </div>
          </div>

          {/* Title */}
          <h3
            style={{
              fontSize: isActive ? "30px" : isCompressed ? "18px" : "22px",
              fontWeight: 880,
              letterSpacing: "-0.04em",
              lineHeight: 1.08,
              color: "#fff",
              marginBottom: "14px",
              minHeight: isCompressed ? "42px" : "auto",
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: isCompressed ? 2 : 1,
              WebkitBoxOrient: "vertical",
              transition:
                "font-size 720ms cubic-bezier(0.16, 1, 0.3, 1), min-height 520ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {channel.name}
          </h3>

          {/* Description never disappears; it becomes compact */}
          <p
            style={{
              fontSize: isActive ? "14.8px" : "13px",
              color: isCompressed
                ? "rgba(255,255,255,0.34)"
                : "rgba(255,255,255,0.5)",
              lineHeight: 1.65,
              maxWidth: isActive ? "440px" : "280px",
              minHeight: isCompressed ? "66px" : "auto",
              overflow: "hidden",
              display: "-webkit-box",
              WebkitLineClamp: isActive || isCompact ? 3 : 2,
              WebkitBoxOrient: "vertical",
              transition:
                "font-size 520ms cubic-bezier(0.16, 1, 0.3, 1), color 320ms ease, max-width 720ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {channel.desc}
          </p>

          <SignalBars
            color={channel.color}
            active={isActive || isCompact || !hasHover}
            compact={isCompact}
          />
        </div>

        {/* Metrics */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "7px",
            alignItems: "center",
            minHeight: "68px",
            overflow: "hidden",
            transition: "all 520ms cubic-bezier(0.16, 1, 0.3, 1)",
          }}
        >
          {channel.metrics.map((metric, metricIndex) => {
            const shouldShowFull =
              isActive || isCompact || !hasHover || metricIndex < 2;

            return (
              <span
                key={metric}
                style={{
                  maxWidth: shouldShowFull ? "180px" : "0px",
                  opacity: shouldShowFull ? 1 : 0,
                  transform: shouldShowFull ? "translateY(0)" : "translateY(6px)",
                  fontSize: "11px",
                  fontWeight: 650,
                  padding: shouldShowFull ? "5px 9px" : "5px 0px",
                  borderRadius: "999px",
                  background: `${channel.color}12`,
                  border: `1px solid ${channel.color}28`,
                  color: channel.color,
                  whiteSpace: "nowrap",
                  overflow: "hidden",
                  transition:
                    "max-width 620ms cubic-bezier(0.16, 1, 0.3, 1), opacity 280ms ease, transform 320ms ease, padding 420ms ease",
                }}
              >
                {metric}
              </span>
            );
          })}

          {/* {isCompressed && (
            <span
              style={{
                fontSize: "11px",
                fontWeight: 700,
                padding: "5px 9px",
                borderRadius: "999px",
                background: "rgba(255,255,255,0.05)",
                border: "1px solid rgba(255,255,255,0.08)",
                color: "rgba(255,255,255,0.48)",
                whiteSpace: "nowrap",
              }}
            >
              +{Math.max(channel.metrics.length - 2, 0)} more
            </span>
          )} */}
        </div>
      </div>
    </motion.div>
  );
}

export default function Platform() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });

  const isCompact = useIsCompact();
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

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
          top: "12%",
          left: "-180px",
          width: "520px",
          height: "520px",
          borderRadius: "999px",
          background:
            "radial-gradient(circle, rgba(66,133,244,0.075), transparent 66%)",
          filter: "blur(44px)",
          pointerEvents: "none",
        }}
      />

      <div
        aria-hidden
        style={{
          position: "absolute",
          bottom: "-220px",
          right: "-180px",
          width: "560px",
          height: "560px",
          borderRadius: "999px",
          background:
            "radial-gradient(circle, rgba(0,208,132,0.07), transparent 66%)",
          filter: "blur(48px)",
          pointerEvents: "none",
        }}
      />

      {/* Subtle grid texture */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.18,
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
          backgroundSize: "74px 74px",
          maskImage: "radial-gradient(circle at center, black, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(circle at center, black, transparent 72%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: "1220px",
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
          transition={{ duration: 0.68, ease: smooth }}
          style={{
            marginBottom: "64px",
            display: "grid",
            gridTemplateColumns: isCompact ? "1fr" : "1.1fr 0.9fr",
            gap: "38px",
            alignItems: "end",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "11.5px",
                fontWeight: 750,
                color: "#4285f4",
                textTransform: "uppercase",
                letterSpacing: "0.14em",
                marginBottom: "14px",
              }}
            >
              Cross-Channel
            </p>

            <h2
              style={{
                fontSize: "clamp(34px, 4.8vw, 58px)",
                fontWeight: 950,
                letterSpacing: "-0.05em",
                lineHeight: 1.04,
                color: "#fff",
                maxWidth: "850px",
                minWidth: "700px"
              }}
            >
              A platform for competitor
              <br />
              intelligence.
            </h2>

            <p
              style={{
                fontSize: "15.5px",
                color: "rgba(255,255,255,0.46)",
                marginTop: "16px",
                maxWidth: "460px",
                lineHeight: 1.68,
              }}
            >
              Track rivals across every channel — in one place, in real time.
              Hover a channel to expand its intelligence layer.
            </p>
          </div>

          <div
            style={{
              justifySelf: isCompact ? "start" : "end",
              maxWidth: "350px",
              padding: "18px",
              borderRadius: "22px",
              background:
                "linear-gradient(135deg, rgba(66,133,244,0.12), rgba(255,255,255,0.035)), #0b0b0d",
              border: "1px solid rgba(255,255,255,0.09)",
              boxShadow:
                "0 24px 80px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.08)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "9px",
                marginBottom: "10px",
              }}
            >
              <span
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "999px",
                  background: "#00d084",
                  boxShadow: "0 0 0 6px rgba(0,208,132,0.1)",
                }}
              />

              <span
                style={{
                  fontSize: "11px",
                  fontWeight: 750,
                  color: "rgba(255,255,255,0.72)",
                  textTransform: "uppercase",
                  letterSpacing: "0.1em",
                }}
              >
                Live channel coverage
              </span>
            </div>

            <p
              style={{
                fontSize: "13.5px",
                color: "rgba(255,255,255,0.45)",
                lineHeight: 1.62,
              }}
            >
              Search, ads, video, and social growth signals stitched together
              into one clean competitor view.
            </p>
          </div>
        </motion.div>

        {/* Cards */}
        <div
          ref={ref}
          onMouseLeave={() => setHoveredIndex(null)}
          style={
            isCompact
              ? {
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                  gap: "14px",
                  alignItems: "stretch",
                }
              : {
                  display: "flex",
                  gap: "14px",
                  alignItems: "stretch",
                  width: "100%",
                }
          }
        >
          {channels.map((channel, index) => (
            <ChannelCard
              key={channel.name}
              channel={channel}
              index={index}
              hoveredIndex={hoveredIndex}
              setHoveredIndex={setHoveredIndex}
              inView={inView}
              isCompact={isCompact}
            />
          ))}
        </div>
      </div>
    </section>
  );
}