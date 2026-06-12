import { useRef } from "react";
import { motion, useInView } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    num: "01",
    title: "Discover",
    desc: "Business context, market position, and growth intent. We start by understanding what your brand needs to achieve commercially before a single creative decision is made.",
    accent: "#FF5A1F",
  },
  {
    num: "02",
    title: "Define",
    desc: "Brand structure, communication direction, and digital priorities. We turn insight into a clear strategic framework that guides every creative decision that follows.",
    accent: "#D9FF45",
  },
  {
    num: "03",
    title: "Design",
    desc: "Identity, packaging, interfaces, content, and assets. The full creative execution — built as an integrated system rather than disconnected deliverables.",
    accent: "#FF5A1F",
  },
  {
    num: "04",
    title: "Deploy",
    desc: "Launch support, rollout systems, and brand evolution. We stay through delivery and beyond — ensuring everything lands correctly and performs as intended.",
    accent: "#D9FF45",
  },
];

export function Process() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section ref={ref} id="process"
      style={{ background: "#F8F5EF", padding: "clamp(80px, 10vw, 140px) 6vw",
        borderTop: "1px solid rgba(17,17,17,0.08)" }}>
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_400px]"
        style={{ gap: "clamp(32px, 5vw, 64px)", marginBottom: "clamp(56px, 7vw, 96px)",
          alignItems: "end" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:20}}
          transition={{ duration: 0.8, ease: EASE }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
            letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111",
            opacity: 0.32, marginBottom: "16px" }}>How We Work</div>
          <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
            fontSize: "clamp(40px, 5.2vw, 68px)", fontWeight: 900, lineHeight: 0.88,
            letterSpacing: "-0.02em", textTransform: "uppercase", color: "#111111" }}>
            Four Stages.<br/>One System.
          </div>
        </motion.div>
        <motion.p
          initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(16px, 1.35vw, 20px)",
            fontWeight: 300, lineHeight: 1.8, color: "#111111", opacity: 0.45 }}>
          Every engagement follows the same rigorous process. From discovery to deployment, we move with intention — ensuring strategy drives creativity and creativity drives results.
        </motion.p>
      </div>

      {/* Steps */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4" style={{ gap: "0",
        borderTop: "1px solid rgba(17,17,17,0.1)" }}>
        {steps.map((step, i) => (
          <motion.div key={i}
            initial={{ opacity: 0, y: 32 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 32 }}
            transition={{ duration: 0.8, delay: i * 0.08, ease: EASE }}
            style={{ padding: "clamp(32px, 4vw, 52px) clamp(20px, 3vw, 40px)",
              borderRight: i < 3 ? "1px solid rgba(17,17,17,0.1)" : "none",
              position: "relative", overflow: "hidden" }}
            onMouseEnter={e => (e.currentTarget.style.background = "rgba(17,17,17,0.03)")}
            onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
            {/* Ghost number */}
            <div aria-hidden style={{ position: "absolute", bottom: "-16px", right: "-8px",
              fontFamily: "'Big Shoulders Display', sans-serif",
              fontSize: "clamp(80px, 12vw, 140px)", fontWeight: 900, lineHeight: 0.85,
              color: step.accent, opacity: 0.055, userSelect: "none", pointerEvents: "none" }}>
              {step.num}
            </div>

            {/* Step number */}
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
              letterSpacing: "0.2em", textTransform: "uppercase", color: step.accent,
              opacity: 0.65, marginBottom: "20px" }}>{step.num}</div>

            {/* Accent line */}
            <motion.div
              initial={{ scaleX: 0 }}
              animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
              transition={{ duration: 0.6, delay: 0.3 + i * 0.08, ease: EASE }}
              style={{ width: "32px", height: "2px", background: step.accent,
                transformOrigin: "left", marginBottom: "20px" }}/>

            {/* Title */}
            <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
              fontSize: "clamp(24px, 2.8vw, 42px)", fontWeight: 900, lineHeight: 0.92,
              letterSpacing: "-0.01em", textTransform: "uppercase", color: "#111111",
              marginBottom: "16px" }}>
              {step.title}
            </div>

            {/* Description */}
            <p style={{ fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(13px, 1vw, 14px)", fontWeight: 300, lineHeight: 1.8,
              color: "#111111", opacity: 0.45, position: "relative", zIndex: 1 }}>
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
