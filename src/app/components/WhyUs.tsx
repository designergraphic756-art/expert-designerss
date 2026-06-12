import { useRef } from "react";
import { motion, useInView } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const pillars = [
  {
    num: "01",
    title: "Strategy Before Styling",
    desc: "Every project begins with business context before creative execution. We understand your market position, competitive landscape, and growth ambitions before we open a design tool.",
    accent: "#FF5A1F",
  },
  {
    num: "02",
    title: "Systems, Not One-Off Designs",
    desc: "We create scalable brand and digital systems. Every element we produce works independently and as part of a larger architecture — so your brand scales without losing coherence.",
    accent: "#D9FF45",
  },
  {
    num: "03",
    title: "Cross-Disciplinary Execution",
    desc: "Brand, packaging, digital, and growth work together. When these disciplines are siloed, they produce inconsistency. When unified, they compound each other's impact.",
    accent: "#FF5A1F",
  },
  {
    num: "04",
    title: "Senior-Led Thinking",
    desc: "Projects are shaped by experienced specialists from first conversation to final delivery. No juniors handed your brief. No work outsourced without your knowledge.",
    accent: "#D9FF45",
  },
];

export function WhyUs() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section ref={ref} id="why"
      style={{ background: "#111111", padding: "clamp(80px, 10vw, 140px) 6vw",
        position: "relative", overflow: "hidden" }}>
      {/* Grain */}
      <svg aria-hidden xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: "-50%", left: "-50%", width: "200%", height: "200%",
          pointerEvents: "none", zIndex: 0, opacity: 0.03,
          animationName: "grainShift", animationDuration: "0.45s",
          animationTimingFunction: "steps(1)", animationIterationCount: "infinite" }}>
        <filter id="why-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#why-grain)"/>
      </svg>

      <div style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px]"
          style={{ gap: "clamp(32px, 5vw, 64px)", marginBottom: "clamp(56px, 7vw, 96px)",
            alignItems: "end" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:20}}
            transition={{ duration: 0.8, ease: EASE }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
              letterSpacing: "0.22em", textTransform: "uppercase", color: "#F8F5EF",
              opacity: 0.28, marginBottom: "16px" }}>Why Clients Work With Us</div>
            <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
              fontSize: "clamp(40px, 5.2vw, 68px)", fontWeight: 900, lineHeight: 0.88,
              letterSpacing: "-0.02em", textTransform: "uppercase", color: "#F8F5EF" }}>
              Built for Long-Term<br/>Brand Growth.
            </div>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(16px, 1.35vw, 20px)",
              fontWeight: 300, lineHeight: 1.8, color: "#F8F5EF", opacity: 0.38 }}>
            We combine strategic rigour with creative excellence and commercial focus — producing work that builds equity while driving measurable results.
          </motion.p>
        </div>

        {/* Pillars grid */}
        <div className="grid grid-cols-1 md:grid-cols-2"
          style={{ gap: "0", borderTop: "1px solid rgba(248,245,239,0.07)" }}>
          {pillars.map((p, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.8, delay: i * 0.09, ease: EASE }}
              style={{ padding: "clamp(36px, 5vw, 60px) clamp(24px, 3.5vw, 48px)",
                borderRight: i % 2 === 0 ? "1px solid rgba(248,245,239,0.07)" : "none",
                borderBottom: i < 2 ? "1px solid rgba(248,245,239,0.07)" : "none",
                position: "relative", overflow: "hidden" }}>
              {/* Ghost number */}
              <div aria-hidden style={{ position: "absolute", bottom: "-12px", right: "-4px",
                fontFamily: "'Big Shoulders Display', sans-serif",
                fontSize: "clamp(100px, 14vw, 160px)", fontWeight: 900, lineHeight: 0.85,
                color: p.accent, opacity: 0.04, userSelect: "none", pointerEvents: "none" }}>
                {p.num}
              </div>

              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                letterSpacing: "0.2em", textTransform: "uppercase", color: p.accent,
                opacity: 0.55, marginBottom: "16px" }}>{p.num}</div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={isInView ? { scaleX: 1 } : { scaleX: 0 }}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.09, ease: EASE }}
                style={{ width: "28px", height: "2px", background: p.accent,
                  transformOrigin: "left", marginBottom: "20px" }}/>
              <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
                fontSize: "clamp(22px, 2.5vw, 36px)", fontWeight: 900, lineHeight: 0.95,
                letterSpacing: "-0.01em", textTransform: "uppercase", color: "#F8F5EF",
                marginBottom: "18px", position: "relative", zIndex: 1 }}>
                {p.title}
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(13px, 1vw, 15px)", fontWeight: 300, lineHeight: 1.8,
                color: "#F8F5EF", opacity: 0.38, position: "relative", zIndex: 1 }}>
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
