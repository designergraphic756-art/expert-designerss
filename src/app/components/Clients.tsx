import { useRef } from "react";
import { motion, useInView } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const clients = [
  "Mankind Pharma",
  "Alembic Pharmaceuticals",
  "Torrent Pharmaceuticals",
  "Cadila Pharmaceuticals",
  "Savya Pharmaceuticals",
  "Safecon Lifesciences",
  "Denmark Pharmaceuticals",
  "Impact Healthcare",
  "Pritam International",
];

export function Clients() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-10% 0px" });

  return (
    <section ref={ref} id="clients"
      style={{ background: "#F8F5EF", padding: "clamp(80px, 10vw, 140px) 6vw",
        borderTop: "1px solid rgba(17,17,17,0.08)", borderBottom: "1px solid rgba(17,17,17,0.08)" }}>
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:20}}
        transition={{ duration: 0.8, ease: EASE }}
        style={{ marginBottom: "clamp(48px, 6vw, 80px)" }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px", letterSpacing: "0.22em",
          textTransform: "uppercase", color: "#111111", opacity: 0.32, marginBottom: "16px" }}>
          Trusted By
        </div>
        <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
          fontSize: "clamp(24px, 3.2vw, 48px)", fontWeight: 900, lineHeight: 0.95,
          letterSpacing: "-0.01em", textTransform: "uppercase", color: "#111111",
          maxWidth: "820px" }}>
          Trusted by teams across healthcare,<br/>packaging &amp; growth-driven businesses
        </div>
      </motion.div>

      {/* Client grid */}
      <div style={{ borderTop: "1px solid rgba(17,17,17,0.09)" }}>
        <div className="grid grid-cols-1 sm:grid-cols-3" style={{ gap: 0 }}>
          {clients.map((client, i) => (
            <motion.div key={client}
              initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
              transition={{ duration: 0.55, delay: i * 0.05, ease: EASE }}
              style={{ padding: "clamp(24px, 3.5vw, 40px) clamp(16px, 2.5vw, 32px)",
                borderRight: (i+1) % 3 !== 0 ? "1px solid rgba(17,17,17,0.09)" : "none",
                borderBottom: i < 6 ? "1px solid rgba(17,17,17,0.09)" : "none",
                display: "flex", alignItems: "center",
                transition: "background 0.25s ease", cursor: "default" }}
              onMouseEnter={e=>(e.currentTarget.style.background="rgba(17,17,17,0.035)")}
              onMouseLeave={e=>(e.currentTarget.style.background="transparent")}>
              {/* Numbered index */}
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                letterSpacing: "0.16em", color: "#111111", opacity: 0.22,
                marginRight: "16px", flexShrink: 0, minWidth: "28px" }}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontSize: "clamp(13px, 1.15vw, 15px)",
                fontWeight: 500, letterSpacing: "0.04em", color: "#111111", opacity: 0.5,
                lineHeight: 1.4, transition: "opacity 0.25s ease" }}>
                {client}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
