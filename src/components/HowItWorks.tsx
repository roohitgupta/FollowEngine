"use client";

import { useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "framer-motion";
import {
  Link2,
  Radar,
  Sparkles,
  ArrowRight,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";

type Step = {
  number: string;
  title: string;
  desc: string;
  color: string;
  icon: LucideIcon;
  label: string;
  preview: ReactNode;
};

const steps: Step[] = [
  {
    number: "01",
    title: "Connect",
    label: "Map the market",
    desc: "Add your domain or paste a competitor URL. FollowEngine instantly maps the full competitive landscape around it.",
    color: "#00d084",
    icon: Link2,
    preview: (
      <div className="hiw-preview-box">
        <div className="hiw-url-bar">
          <span className="hiw-url-dot" />
          <span>yourbrand.com</span>
        </div>
        <div className="hiw-preview-row">
          <span>Direct competitors</span>
          <strong>18 found</strong>
        </div>
        <div className="hiw-preview-row">
          <span>Growth channels</span>
          <strong>4 active</strong>
        </div>
      </div>
    ),
  },
  {
    number: "02",
    title: "Follow",
    label: "Track signals",
    desc: "Select the channels and competitors you want to monitor. We start tracking across YouTube, TikTok, Google, and Meta immediately.",
    color: "#4285f4",
    icon: Radar,
    preview: (
      <div className="hiw-signal-panel">
        {["YouTube", "TikTok", "Google", "Meta"].map((item, index) => (
          <div key={item} className="hiw-signal-row">
            <span>{item}</span>
            <div className="hiw-bars">
              {[32, 58, 44, 76].map((height, barIndex) => (
                <i
                  key={barIndex}
                  style={{
                    height: `${height + index * 4}%`,
                  }}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    number: "03",
    title: "Copy",
    label: "Ship smarter",
    desc: "Get AI-summarized strategy briefs delivered to your dashboard. Identify what's working, adapt it to your brand, and ship.",
    color: "#a855f7",
    icon: Sparkles,
    preview: (
      <div className="hiw-brief-card">
        <div className="hiw-brief-title">
          <Sparkles size={13} />
          AI strategy brief
        </div>
        {["New hook pattern detected", "Pricing page ads increased", "SEO gap ready to target"].map(
          (item) => (
            <div key={item} className="hiw-check-row">
              <CheckCircle2 size={13} />
              <span>{item}</span>
            </div>
          )
        )}
      </div>
    ),
  },
];

const ease = [0.16, 1, 0.3, 1] as const;

function StepCard({
  step,
  index,
  inView,
  activeIndex,
  setActiveIndex,
}: {
  step: Step;
  index: number;
  inView: boolean;
  activeIndex: number | null;
  setActiveIndex: (index: number | null) => void;
}) {
  const Icon = step.icon;
  const isActive = activeIndex === index || (activeIndex === null && index === 1);
  const isDimmed = activeIndex !== null && activeIndex !== index;

  return (
    <motion.div
      className="hiw-card"
      onMouseEnter={() => setActiveIndex(index)}
      onMouseLeave={() => setActiveIndex(null)}
      initial={{ opacity: 0, y: 34, filter: "blur(12px)" }}
      animate={
        inView
          ? {
              opacity: isDimmed ? 0.72 : 1,
              y: 0,
              filter: "blur(0px)",
            }
          : undefined
      }
      transition={{
        duration: 0.68,
        delay: index * 0.14,
        ease,
      }}
      whileHover={{
        y: -8,
        transition: { duration: 0.28, ease },
      }}
      style={{
        borderColor: isActive ? `${step.color}55` : "rgba(255,255,255,0.085)",
        boxShadow: isActive
          ? `0 34px 110px rgba(0,0,0,0.52), 0 0 70px ${step.color}18, inset 0 1px 0 rgba(255,255,255,0.09)`
          : "0 24px 80px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.07)",
      }}
    >
      <div
        aria-hidden
        className="hiw-card-glow"
        style={{
          background: `radial-gradient(circle 320px at 18% 0%, ${step.color}24, transparent 68%)`,
          opacity: isActive ? 1 : 0.48,
        }}
      />

      <div
        aria-hidden
        className="hiw-side-line"
        style={{
          background: step.color,
          opacity: isActive ? 0.9 : 0,
          boxShadow: `0 0 28px ${step.color}`,
        }}
      />

      <div className="hiw-card-top">
        <div
          className="hiw-icon-box"
          style={{
            color: step.color,
            background: `${step.color}16`,
            borderColor: `${step.color}36`,
            boxShadow: isActive ? `0 0 42px ${step.color}22` : "none",
          }}
        >
          <Icon size={20} strokeWidth={1.9} />
        </div>

        <div
          className="hiw-number-pill"
          style={{
            color: step.color,
            background: `${step.color}12`,
            borderColor: `${step.color}28`,
          }}
        >
          {step.number}
        </div>
      </div>

      <div className="hiw-content">
        <p style={{ color: step.color }} className="hiw-step-label">
          {step.label}
        </p>

        <h3>{step.title}</h3>

        <p className="hiw-description">{step.desc}</p>
      </div>

      <motion.div
        className="hiw-preview"
        animate={{
          opacity: isActive ? 1 : 0.72,
          scale: isActive ? 1 : 0.985,
        }}
        transition={{ duration: 0.35, ease }}
      >
        {step.preview}
      </motion.div>

      <div className="hiw-card-footer">
        <span>Step {index + 1}</span>
        <ArrowRight
          size={15}
          strokeWidth={2.2}
          color={isActive ? step.color : "rgba(255,255,255,0.38)"}
        />
      </div>
    </motion.div>
  );
}

export default function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-8%" });
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section className="hiw-section">
      <div aria-hidden className="hiw-top-separator" />

      <div aria-hidden className="hiw-bg-grid" />
      <div aria-hidden className="hiw-green-bloom" />
      <div aria-hidden className="hiw-purple-bloom" />

      <div className="hiw-container">
        <motion.div
          className="hiw-header"
          initial={{ opacity: 0, y: 24, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease }}
        >
          <p>Process</p>

          <h2>
            Go from competitor URL
            <br />
            to growth playbook.
          </h2>

          <span>
            FollowEngine turns scattered competitor activity into a simple
            workflow: connect the market, follow the right signals, and copy
            what is already working.
          </span>
        </motion.div>

        <div ref={ref} className="hiw-steps-wrap">
          {/* Desktop connector line */}
          <div aria-hidden className="hiw-connector">
            <motion.div
              className="hiw-connector-fill"
              initial={{ scaleX: 0 }}
              animate={inView ? { scaleX: 1 } : undefined}
              transition={{ duration: 1.15, delay: 0.25, ease }}
            />
          </div>

          <div className="hiw-steps-grid">
            {steps.map((step, index) => (
              <StepCard
                key={step.number}
                step={step}
                index={index}
                inView={inView}
                activeIndex={activeIndex}
                setActiveIndex={setActiveIndex}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        .hiw-section {
          padding: 120px 24px;
          background: #080808;
          position: relative;
          overflow: hidden;
        }

        .hiw-top-separator {
          position: absolute;
          top: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 620px;
          max-width: 82%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
          pointer-events: none;
        }

        .hiw-bg-grid {
          position: absolute;
          inset: 0;
          opacity: 0.18;
          background-image:
            linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px);
          background-size: 74px 74px;
          mask-image: radial-gradient(circle at center, black, transparent 72%);
          -webkit-mask-image: radial-gradient(circle at center, black, transparent 72%);
          pointer-events: none;
        }

        .hiw-green-bloom {
          position: absolute;
          top: 18%;
          left: 50%;
          transform: translateX(-50%);
          width: 760px;
          height: 420px;
          border-radius: 999px;
          background: radial-gradient(ellipse at center, rgba(0,208,132,0.075), transparent 70%);
          filter: blur(42px);
          pointer-events: none;
        }

        .hiw-purple-bloom {
          position: absolute;
          bottom: -240px;
          right: -180px;
          width: 560px;
          height: 560px;
          border-radius: 999px;
          background: radial-gradient(circle, rgba(168,85,247,0.08), transparent 64%);
          filter: blur(44px);
          pointer-events: none;
        }

        .hiw-container {
          max-width: 1140px;
          margin: 0 auto;
          position: relative;
          z-index: 2;
        }

        .hiw-header {
          text-align: center;
          margin-bottom: 76px;
        }

        .hiw-header p {
          font-size: 11.5px;
          font-weight: 750;
          color: #a855f7;
          text-transform: uppercase;
          letter-spacing: 0.14em;
          margin-bottom: 15px;
        }

        .hiw-header h2 {
          font-size: clamp(34px, 5vw, 62px);
          font-weight: 950;
          letter-spacing: -0.05em;
          line-height: 1.04;
          color: #fff;
          margin-bottom: 18px;
        }

        .hiw-header span {
          display: block;
          margin: 0 auto;
          font-size: 15.5px;
          color: rgba(255,255,255,0.46);
          max-width: 580px;
          line-height: 1.72;
        }

        .hiw-steps-wrap {
          position: relative;
        }

        .hiw-connector {
          position: absolute;
          top: 58px;
          left: 17%;
          right: 17%;
          height: 1px;
          background: rgba(255,255,255,0.075);
          overflow: hidden;
          z-index: 0;
        }

        .hiw-connector-fill {
          width: 100%;
          height: 100%;
          transform-origin: left center;
          background: linear-gradient(90deg, #00d084, #4285f4, #a855f7);
        }

        .hiw-steps-grid {
          position: relative;
          z-index: 1;
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 22px;
        }

        .hiw-card {
          min-height: 440px;
          padding: 28px;
          border-radius: 28px;
          background: linear-gradient(145deg, rgba(255,255,255,0.06), rgba(255,255,255,0.024)), #0b0b0d;
          border: 1px solid rgba(255,255,255,0.085);
          position: relative;
          overflow: hidden;
          isolation: isolate;
          cursor: default;
          transition:
            border-color 320ms ease,
            box-shadow 360ms ease,
            transform 320ms cubic-bezier(0.16, 1, 0.3, 1);
        }

        .hiw-card-glow {
          position: absolute;
          inset: 0;
          z-index: -2;
          pointer-events: none;
          transition: opacity 320ms ease;
        }

        .hiw-card::after {
          content: "";
          position: absolute;
          left: 0;
          right: 0;
          bottom: 0;
          height: 52%;
          background: linear-gradient(to top, rgba(0,0,0,0.62), transparent);
          z-index: -1;
          pointer-events: none;
        }

        .hiw-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 12%;
          right: 12%;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.25), transparent);
          pointer-events: none;
        }

        .hiw-side-line {
          position: absolute;
          left: 0;
          top: 18%;
          bottom: 18%;
          width: 2px;
          border-radius: 999px;
          transition: opacity 320ms ease;
        }

        .hiw-card-top {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 14px;
          margin-bottom: 28px;
        }

        .hiw-icon-box {
          width: 54px;
          height: 54px;
          border-radius: 18px;
          border: 1px solid;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: all 320ms ease;
        }

        .hiw-number-pill {
          height: 34px;
          padding: 0 12px;
          border-radius: 999px;
          border: 1px solid;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 12px;
          font-weight: 850;
          letter-spacing: -0.02em;
          font-variant-numeric: tabular-nums;
        }

        .hiw-content {
          margin-bottom: 24px;
        }

        .hiw-step-label {
          font-size: 11px;
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 0.12em;
          margin-bottom: 12px;
        }

        .hiw-content h3 {
          font-size: 28px;
          font-weight: 900;
          letter-spacing: -0.04em;
          line-height: 1.08;
          color: #fff;
          margin-bottom: 14px;
        }

        .hiw-description {
          font-size: 14px;
          color: rgba(255,255,255,0.48);
          line-height: 1.72;
        }

        .hiw-preview {
          margin-top: auto;
          min-height: 132px;
          border-radius: 20px;
          border: 1px solid rgba(255,255,255,0.075);
          background: rgba(255,255,255,0.035);
          padding: 14px;
          overflow: hidden;
        }

        .hiw-preview-box,
        .hiw-signal-panel,
        .hiw-brief-card {
          height: 100%;
        }

        .hiw-url-bar {
          height: 34px;
          border-radius: 999px;
          background: rgba(255,255,255,0.055);
          border: 1px solid rgba(255,255,255,0.075);
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 0 12px;
          color: rgba(255,255,255,0.72);
          font-size: 12px;
          margin-bottom: 12px;
        }

        .hiw-url-dot {
          width: 7px;
          height: 7px;
          border-radius: 999px;
          background: #00d084;
          box-shadow: 0 0 0 5px rgba(0,208,132,0.1);
        }

        .hiw-preview-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          gap: 12px;
          padding: 9px 2px;
          border-bottom: 1px solid rgba(255,255,255,0.055);
          font-size: 12px;
          color: rgba(255,255,255,0.42);
        }

        .hiw-preview-row:last-child {
          border-bottom: 0;
        }

        .hiw-preview-row strong {
          color: rgba(255,255,255,0.82);
          font-size: 12px;
        }

        .hiw-signal-row {
          display: grid;
          grid-template-columns: 74px 1fr;
          align-items: center;
          gap: 12px;
          padding: 7px 0;
          font-size: 12px;
          color: rgba(255,255,255,0.5);
        }

        .hiw-bars {
          display: flex;
          align-items: end;
          gap: 4px;
          height: 22px;
        }

        .hiw-bars i {
          width: 100%;
          max-width: 18px;
          min-width: 8px;
          border-radius: 999px;
          background: rgba(66,133,244,0.5);
        }

        .hiw-brief-title {
          display: flex;
          align-items: center;
          gap: 7px;
          color: rgba(255,255,255,0.78);
          font-size: 12px;
          font-weight: 750;
          margin-bottom: 14px;
        }

        .hiw-check-row {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 8px 0;
          color: rgba(255,255,255,0.52);
          font-size: 12px;
          border-bottom: 1px solid rgba(255,255,255,0.055);
        }

        .hiw-check-row:last-child {
          border-bottom: 0;
        }

        .hiw-check-row svg {
          color: #a855f7;
          flex-shrink: 0;
        }

        .hiw-card-footer {
          margin-top: 18px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: rgba(255,255,255,0.34);
          font-size: 12px;
          font-weight: 650;
        }

        @media (max-width: 980px) {
          .hiw-section {
            padding: 92px 20px;
          }

          .hiw-header {
            text-align: left;
            margin-bottom: 48px;
          }

          .hiw-header span {
            margin: 0;
          }

          .hiw-connector {
            display: none;
          }

          .hiw-steps-grid {
            grid-template-columns: 1fr;
          }

          .hiw-card {
            min-height: auto;
          }
        }

        @media (max-width: 560px) {
          .hiw-section {
            padding: 84px 18px;
          }

          .hiw-card {
            padding: 24px;
            border-radius: 24px;
          }

          .hiw-content h3 {
            font-size: 25px;
          }

          .hiw-preview {
            min-height: 124px;
          }
        }
      `}</style>
    </section>
  );
}