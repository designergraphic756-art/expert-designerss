import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const expertise = [
  {
    index: "001",
    title: "Brand Systems",
    accent: "#FF5A1F",
    bg: "linear-gradient(145deg, #1C0800 0%, #2A1000 50%, #111111 100%)",
    description: "Identity architectures built to last decades. We create brand systems that don't just look good — they create recognition, command authority, and become the most valuable commercial asset your business owns.",
    services: ["Brand Strategy", "Identity Systems", "Brand Architecture", "Visual Direction", "Guidelines & Standards"],
    insight: "The strongest brands are recognised before their name is read.",
  },
  {
    index: "002",
    title: "Packaging Design",
    accent: "#D9FF45",
    bg: "linear-gradient(145deg, #0A1200 0%, #131a00 50%, #111111 100%)",
    description: "Packaging is the first campaign. We engineer packaging systems that stop consumers mid-aisle — structural intelligence, material precision, and visual identity that communicates premium before a single word is processed.",
    services: ["Pharmaceutical Packaging", "Product Packaging", "Label Systems", "Compliance Design", "Shelf Impact Design"],
    insight: "72% of purchase decisions are made at the point of sale.",
  },
  {
    index: "003",
    title: "Digital Experiences",
    accent: "#FF5A1F",
    bg: "linear-gradient(145deg, #050A18 0%, #0A1228 50%, #111111 100%)",
    description: "Digital presences built around clarity, conversion, and brand coherence. From websites to product interfaces, we create digital experiences that work as hard for your brand as your best salesperson.",
    services: ["Website Design", "UI/UX Design", "Web Development", "Landing Pages", "Product Interfaces"],
    insight: "A brand's digital experience is now its primary sales environment.",
  },
  {
    index: "004",
    title: "Content Ecosystems",
    accent: "#D9FF45",
    bg: "linear-gradient(145deg, #100010 0%, #180818 50%, #111111 100%)",
    description: "Content systems designed to compound. Not one-off posts — scalable creative architectures that build brand equity over time while driving consistent engagement across every platform.",
    services: ["Social Media Systems", "Creative Campaigns", "Communication Design", "Brand Storytelling", "Motion Content"],
    insight: "Consistent brand storytelling increases customer retention by 5×.",
  },
  {
    index: "005",
    title: "Growth Operations",
    accent: "#FF5A1F",
    bg: "linear-gradient(145deg, #0A0A0A 0%, #141414 50%, #111111 100%)",
    description: "Performance marketing engineered around brand equity. We combine SEO foundations, lead generation systems, performance creative, and AI-powered workflows to create growth infrastructure that compounds.",
    services: ["SEO Foundations", "Lead Generation", "Performance Creative", "Growth Systems", "AI Workflows"],
    insight: "Brand-led performance campaigns deliver 4× the ROI of performance-only tactics.",
  },
];

function ExpertiseRow({ item, index, isInView }: {
  item: typeof expertise[number]; index: number; isInView: boolean;
}) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.8, delay: index * 0.06, ease: EASE }}
      style={{ borderBottom: "1px solid rgba(17,17,17,0.1)" }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", background: "none", border: "none", cursor: "pointer",
          textAlign: "left", padding: "clamp(26px, 3.5vw, 42px) 0",
          display: "grid",
          gridTemplateColumns: "clamp(32px, 3.5vw, 48px) 1fr auto auto",
          alignItems: "center", gap: "clamp(18px, 2.5vw, 40px)",
          transition: "opacity 0.2s" }}
        onMouseEnter={e => (e.currentTarget.style.opacity = "0.72")}
        onMouseLeave={e => (e.currentTarget.style.opacity = "1")}
      >
        {/* Index */}
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
          letterSpacing: "0.16em", textTransform: "uppercase", color: item.accent, opacity: 0.6 }}>
          {item.index}
        </span>
        {/* Title */}
        <span style={{ fontFamily: "'Big Shoulders Display', sans-serif",
          fontSize: "clamp(26px, 3.8vw, 58px)", fontWeight: 900, lineHeight: 0.9,
          letterSpacing: "-0.01em", textTransform: "uppercase", color: "#111111" }}>
          {item.title}
        </span>
        {/* Service count */}
        <span className="hidden md:block" style={{ fontFamily: "'DM Sans', sans-serif",
          fontSize: "10px", letterSpacing: "0.14em", textTransform: "uppercase",
          color: "#111111", opacity: 0.26 }}>
          {item.services.length} disciplines
        </span>
        {/* Toggle */}
        <motion.div animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.35, ease: EASE }}
          style={{ width: "30px", height: "30px",
            border: `1px solid ${open ? item.accent : "rgba(17,17,17,0.18)"}`,
            display: "flex", alignItems: "center", justifyContent: "center",
            flexShrink: 0, transition: "border-color 0.3s" }}>
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <line x1="6" y1="0" x2="6" y2="12" stroke={open ? item.accent : "#111"} strokeWidth="1.2"/>
            <line x1="0" y1="6" x2="12" y2="6" stroke={open ? item.accent : "#111"} strokeWidth="1.2"/>
          </svg>
        </motion.div>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.55, ease: EASE }}
            style={{ overflow: "hidden" }}>
            <div style={{ background: item.bg, padding: "clamp(32px, 4.5vw, 56px)",
              position: "relative", overflow: "hidden" }}>
              {/* Ghost number */}
              <div aria-hidden style={{ position: "absolute", bottom: "-16px", right: "3vw",
                fontFamily: "'Big Shoulders Display', sans-serif",
                fontSize: "clamp(100px, 16vw, 200px)", fontWeight: 900, lineHeight: 0.85,
                color: item.accent, opacity: 0.045, userSelect: "none", pointerEvents: "none",
                letterSpacing: "-0.02em" }}>{item.index}</div>

              <div className="grid grid-cols-1 md:grid-cols-[1fr_280px]"
                style={{ gap: "clamp(32px, 5vw, 64px)", position: "relative", zIndex: 1 }}>
                {/* Left: description + insight */}
                <div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif",
                    fontSize: "clamp(16px, 1.35vw, 20px)", fontWeight: 300, lineHeight: 1.85,
                    color: "#F8F5EF", opacity: 0.52, marginBottom: "clamp(24px, 3vw, 36px)" }}>
                    {item.description}
                  </p>
                  <div style={{ borderLeft: `2px solid ${item.accent}`, paddingLeft: "20px" }}>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                      letterSpacing: "0.2em", textTransform: "uppercase", color: item.accent,
                      opacity: 0.6, marginBottom: "8px" }}>Insight</div>
                    <p style={{ fontFamily: "'DM Sans', sans-serif",
                      fontSize: "clamp(13px, 1vw, 15px)", fontWeight: 300, lineHeight: 1.7,
                      color: "#F8F5EF", opacity: 0.38 }}>{item.insight}</p>
                  </div>
                </div>
                {/* Right: service list */}
                <div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                    letterSpacing: "0.22em", textTransform: "uppercase", color: item.accent,
                    opacity: 0.6, marginBottom: "20px" }}>Includes</div>
                  {item.services.map((svc, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: "12px",
                      paddingBottom: "12px", marginBottom: "12px",
                      borderBottom: i < item.services.length - 1 ? "1px solid rgba(248,245,239,0.07)" : "none" }}>
                      <span style={{ width: "4px", height: "4px", borderRadius: "50%",
                        background: item.accent, flexShrink: 0, opacity: 0.6 }}/>
                      <span style={{ fontFamily: "'DM Sans', sans-serif",
                        fontSize: "clamp(12px, 0.95vw, 14px)", fontWeight: 300,
                        color: "#F8F5EF", opacity: 0.5 }}>{svc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export function Expertise() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });

  return (
    <section ref={ref} id="work"
      style={{ background: "#F8F5EF", padding: "clamp(80px, 10vw, 140px) 6vw" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
        marginBottom: "clamp(32px, 4vw, 52px)", paddingBottom: "24px",
        borderBottom: "1px solid rgba(17,17,17,0.1)" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:20}}
          transition={{ duration: 0.8, ease: EASE }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
            letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111",
            opacity: 0.33, marginBottom: "14px" }}>09 — Expertise</div>
          <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
            fontSize: "clamp(40px, 5.2vw, 68px)", fontWeight: 900, lineHeight: 0.88,
            letterSpacing: "-0.02em", textTransform: "uppercase", color: "#111111" }}>
            Expertise That
            <br/>Moves Brands Forward.
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="hidden md:block"
          style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", letterSpacing: "0.12em",
            color: "#111111", opacity: 0.24, flexShrink: 0, marginLeft: "40px",
            textAlign: "right", lineHeight: 1.7 }}>
          Brand Strategy<br/>to Growth Systems
        </motion.div>
      </div>

      <div>
        {expertise.map((item, i) => (
          <ExpertiseRow key={item.index} item={item} index={i} isInView={isInView}/>
        ))}
      </div>
    </section>
  );
}
