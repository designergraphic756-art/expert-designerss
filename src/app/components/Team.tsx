import { useRef } from "react";
import { motion, useInView } from "motion/react";
import imgShahrukh from "../../imports/Shahrukh_Khan-1.jpg";
import imgPriyank from "../../imports/Priyank_Bhadwaj.jpg";
import imgVishvesh from "../../imports/Vishvesh_Rai.jpg";

const EASE = [0.16, 1, 0.3, 1] as const;

const team = [
  {
    name: "Shahrukh Khan",
    role: "Head of Brand Systems & Visual Direction",
    credential: "IIIT Bangalore Alumni",
    bio: "Shapes identity systems, packaging experiences, and visual communication frameworks that help brands become more recognisable, premium, and commercially effective.",
    img: imgShahrukh,
    accent: "#D9FF45",
    disciplines: ["Brand Strategy", "Visual Identity", "Packaging Systems"],
  },
  {
    name: "Priyank Bhardwaj",
    role: "Director of Digital Experience & Product Design",
    credential: "IIIT Bangalore Alumni",
    bio: "Leads website, UI/UX, and digital experience design with a focus on usability, clarity, performance, and conversion-focused interaction systems.",
    img: imgPriyank,
    accent: "#00C8E8",
    disciplines: ["Website Design", "UI/UX", "Product Interfaces"],
  },
  {
    name: "Vishvesh Rai",
    role: "Chief AI & Product Officer",
    credential: "IIT Patna Alumni",
    bio: "Leads the intersection of AI, product strategy, growth systems, and digital innovation. Combines product thinking, SEO, performance marketing, and AI-powered workflows to build scalable systems that connect user behaviour, technology, and business growth.",
    img: imgVishvesh,
    accent: "#D9FF45",
    disciplines: ["AI Workflows", "Growth Systems", "SEO & Performance"],
  },
];

export function Team() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });

  return (
    <section ref={ref} id="team"
      style={{ background: "#111111", padding: "clamp(80px, 10vw, 140px) 6vw",
        position: "relative", overflow: "hidden" }}>
      {/* Grain */}
      <svg aria-hidden xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: "-50%", left: "-50%", width: "200%", height: "200%",
          pointerEvents: "none", zIndex: 0, opacity: 0.03,
          animationName: "grainShift", animationDuration: "0.45s",
          animationTimingFunction: "steps(1)", animationIterationCount: "infinite" }}>
        <filter id="team-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#team-grain)"/>
      </svg>

      <div style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
          marginBottom: "clamp(40px, 5vw, 64px)", paddingBottom: "24px",
          borderBottom: "1px solid rgba(248,245,239,0.07)" }}>
          <motion.div
            initial={{ opacity: 0, y: 16 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:16}}
            transition={{ duration: 0.8, ease: EASE }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
              letterSpacing: "0.22em", textTransform: "uppercase", color: "#F8F5EF",
              opacity: 0.25, marginBottom: "12px" }}>Specialists</div>
            <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
              fontSize: "clamp(36px, 5vw, 72px)", fontWeight: 900, lineHeight: 0.9,
              letterSpacing: "-0.02em", textTransform: "uppercase", color: "#F8F5EF" }}>
              Built by Specialists.
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="hidden md:block"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
              letterSpacing: "0.14em", color: "#F8F5EF", opacity: 0.22, textAlign: "right" }}>
            Senior-Led Thinking.<br/>Every Project.
          </motion.div>
        </div>

        {/* 3-column grid — all visible together */}
        <div className="grid grid-cols-1 md:grid-cols-3" style={{ gap: "clamp(24px, 3vw, 40px)" }}>
          {team.map((member, i) => (
            <motion.div key={i}
              initial={{ opacity: 0, y: 28 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
              transition={{ duration: 0.85, delay: i * 0.1, ease: EASE }}>

              {/* Portrait — compact, 40% of card */}
              <div style={{ position: "relative", overflow: "hidden",
                marginBottom: "clamp(16px, 2vw, 22px)" }}>
                <img src={member.img} alt={member.name}
                  style={{ width: "100%", display: "block",
                    aspectRatio: "4/5", objectFit: "cover", objectPosition: "top center",
                    filter: "grayscale(14%) contrast(1.02)",
                    transition: "filter 0.45s ease" }}
                  onMouseEnter={e=>(e.currentTarget.style.filter="grayscale(0%) contrast(1.02)")}
                  onMouseLeave={e=>(e.currentTarget.style.filter="grayscale(14%) contrast(1.02)")}/>
                {/* Bottom accent */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                  height: "3px", background: member.accent }}/>
                {/* Top-left corner mark */}
                <div style={{ position: "absolute", top: "10px", left: "10px",
                  fontFamily: "'DM Sans', sans-serif", fontSize: "8px",
                  letterSpacing: "0.16em", color: "#F8F5EF", opacity: 0.2,
                  background: "rgba(0,0,0,0.35)", padding: "3px 6px" }}>
                  {String(i+1).padStart(2,"0")}
                </div>
              </div>

              {/* Content — 60% */}
              <div>
                {member.credential && (
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                    letterSpacing: "0.2em", textTransform: "uppercase",
                    color: member.accent, opacity: 0.7, marginBottom: "8px" }}>
                    {member.credential}
                  </div>
                )}
                <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
                  fontSize: "clamp(20px, 2.2vw, 30px)", fontWeight: 900, lineHeight: 0.95,
                  letterSpacing: "-0.01em", textTransform: "uppercase", color: "#F8F5EF",
                  marginBottom: "6px" }}>
                  {member.name}
                </div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px",
                  letterSpacing: "0.05em", color: "#F8F5EF", opacity: 0.3,
                  marginBottom: "12px", lineHeight: 1.45 }}>
                  {member.role}
                </div>
                <div style={{ width: "28px", height: "2px", background: member.accent,
                  opacity: 0.6, marginBottom: "12px" }}/>
                <p style={{ fontFamily: "'DM Sans', sans-serif",
                  fontSize: "clamp(12px, 0.9vw, 13px)", fontWeight: 300, lineHeight: 1.78,
                  color: "#F8F5EF", opacity: 0.36, marginBottom: "14px" }}>
                  {member.bio}
                </p>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  {member.disciplines.map(d => (
                    <span key={d} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "8px",
                      letterSpacing: "0.16em", textTransform: "uppercase",
                      color: member.accent, border: `1px solid ${member.accent}`,
                      padding: "4px 8px", opacity: 0.45 }}>
                      {d}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Extended team */}
        <motion.div
          initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
          transition={{ duration: 0.7, delay: 0.45 }}
          style={{ marginTop: "clamp(40px, 5vw, 64px)", paddingTop: "clamp(24px, 3vw, 36px)",
            borderTop: "1px solid rgba(248,245,239,0.07)",
            display: "flex", gap: "16px", alignItems: "flex-start", maxWidth: "560px" }}>
          <div style={{ width: "28px", height: "2px", background: "#D9FF45",
            marginTop: "9px", flexShrink: 0 }}/>
          <p style={{ fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(13px, 1vw, 15px)", fontWeight: 300, lineHeight: 1.78,
            color: "#F8F5EF", opacity: 0.28 }}>
            Supported by a multidisciplinary network of designers, motion artists, video editors,
            social media specialists, developers, and performance marketers.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
