import { useRef } from "react";
import { motion, useInView } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Founder() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section ref={ref} id="founder"
      style={{ background: "#F8F5EF", padding: "clamp(80px, 10vw, 130px) 6vw",
        position: "relative", overflow: "hidden",
        borderTop: "1px solid rgba(17,17,17,0.07)" }}>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px]"
        style={{ gap: "clamp(48px, 7vw, 96px)", alignItems: "center" }}>

        {/* Left: editorial quote */}
        <div>
          <motion.div
            initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
            transition={{ duration: 0.6 }}
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
              letterSpacing: "0.24em", textTransform: "uppercase", color: "#111111",
              opacity: 0.26, marginBottom: "clamp(24px, 3vw, 36px)" }}>
            Founder
          </motion.div>

          {/* Opening mark */}
          <motion.div
            initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
            transition={{ duration: 0.8, ease: EASE }}
            style={{ fontFamily: "'Big Shoulders Display', sans-serif",
              fontSize: "clamp(60px, 9vw, 120px)", fontWeight: 900, lineHeight: 0.7,
              color: "#00C8E8", opacity: 0.15, marginBottom: "4px", userSelect: "none" }}>
            "
          </motion.div>

          {/* Quote — first half, muted */}
          {["Great brands are not built", "by design alone."].map((line, i) => (
            <div key={i} style={{ overflow: "hidden", display: "block" }}>
              <motion.div
                initial={{ y: "108%", skewY: 0.6 }}
                animate={isInView ? { y: "0%", skewY: 0 } : { y: "108%", skewY: 0.6 }}
                transition={{ duration: 0.95, delay: 0.08 + i * 0.07, ease: EASE }}
                style={{ display: "block", fontFamily: "'Big Shoulders Display', sans-serif",
                  fontSize: "clamp(28px, 3.8vw, 58px)", fontWeight: 900, lineHeight: 0.92,
                  letterSpacing: "-0.015em", textTransform: "uppercase",
                  color: "rgba(17,17,17,0.2)" }}>
                {line}
              </motion.div>
            </div>
          ))}

          <div style={{ height: "clamp(4px, 0.5vw, 8px)" }}/>

          {/* Quote — pivot, full weight */}
          {["They are built when strategy,", "creativity, technology,", "and growth move together."].map((line, i) => (
            <div key={i} style={{ overflow: "hidden", display: "block" }}>
              <motion.div
                initial={{ y: "108%", skewY: 0.6 }}
                animate={isInView ? { y: "0%", skewY: 0 } : { y: "108%", skewY: 0.6 }}
                transition={{ duration: 0.95, delay: 0.22 + i * 0.07, ease: EASE }}
                style={{ display: "block", fontFamily: "'Big Shoulders Display', sans-serif",
                  fontSize: "clamp(28px, 3.8vw, 58px)", fontWeight: 900, lineHeight: 0.92,
                  letterSpacing: "-0.015em", textTransform: "uppercase", color: "#111111" }}>
                {line}
              </motion.div>
            </div>
          ))}

          {/* Supporting line */}
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.8, delay: 0.65, ease: EASE }}
            style={{ marginTop: "clamp(20px, 2.5vw, 32px)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(14px, 1.1vw, 17px)", fontWeight: 300, lineHeight: 1.8,
              color: "#111111", opacity: 0.42, maxWidth: "480px",
              borderLeft: "2px solid rgba(17,17,17,0.1)", paddingLeft: "18px" }}>
            Expert Designers exists to unite these disciplines into one system — creating brands
            that are remembered, trusted, and built to scale.
          </motion.p>
        </div>

        {/* Right: signature */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:20}}
          transition={{ duration: 0.9, delay: 0.4, ease: EASE }}>
          <div style={{ display: "flex", alignItems: "center", gap: "14px", marginBottom: "16px" }}>
            <div style={{ width: "36px", height: "2px", background: "#00C8E8" }}/>
            <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
              letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111", opacity: 0.26 }}>
              Founder
            </span>
          </div>
          <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
            fontSize: "clamp(26px, 3.2vw, 46px)", fontWeight: 900, lineHeight: 0.92,
            letterSpacing: "-0.015em", textTransform: "uppercase", color: "#111111",
            marginBottom: "10px" }}>
            Imran Khan
          </div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
            letterSpacing: "0.1em", color: "#111111", opacity: 0.28, marginBottom: "32px" }}>
            Expert Designers — Est. 2021
          </div>
          {/* Print registration mark */}
          <svg width="56" height="56" viewBox="0 0 56 56" fill="none" style={{ opacity: 0.09 }}>
            <circle cx="28" cy="28" r="26" stroke="#111" strokeWidth="0.7"/>
            <circle cx="28" cy="28" r="14" stroke="#111" strokeWidth="0.4"/>
            <circle cx="28" cy="28" r="4" fill="#111" opacity="0.4"/>
            <line x1="2" y1="28" x2="54" y2="28" stroke="#111" strokeWidth="0.5"/>
            <line x1="28" y1="2" x2="28" y2="54" stroke="#111" strokeWidth="0.5"/>
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
