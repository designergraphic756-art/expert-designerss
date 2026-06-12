import { useRef } from "react";
import { motion, useInView } from "motion/react";
import logoWhite from "../../imports/Expert_Designer_Logo-01.png";

const EASE = [0.16, 1, 0.3, 1] as const;

const cols = [
  {
    label: "Services",
    links: [
      { text: "Brand Strategy", href: "#work" },
      { text: "Packaging Design", href: "#work" },
      { text: "UI/UX Design", href: "#work" },
      { text: "Web Development", href: "#work" },
      { text: "Performance Marketing", href: "#work" },
    ],
  },
  {
    label: "Company",
    links: [
      { text: "Selected Work", href: "#work" },
      { text: "How We Work", href: "#process" },
      { text: "Our Team", href: "#team" },
      { text: "Founder", href: "#founder" },
      { text: "FAQs", href: "#faq" },
    ],
  },
  {
    label: "Contact",
    links: [
      { text: "info@expertdesigners.in", href: "mailto:info@expertdesigners.in" },
      { text: "+91 8171411727", href: "tel:+918171411727" },
      { text: "New Delhi, India", href: "#" },
      { text: "Roorkee, Uttarakhand", href: "#" },
    ],
  },
];

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/expertdesignerss/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/expertdesignerss/" },
  { name: "Behance", href: "#" },
];

export function Footer() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-5% 0px" });

  return (
    <footer ref={ref} id="footer"
      style={{ background: "#111111", borderTop: "1px solid rgba(248,245,239,0.06)" }}>
      {/* Main body */}
      <div style={{ padding: "clamp(60px, 9vw, 120px) 6vw clamp(48px, 6vw, 80px)",
        borderBottom: "1px solid rgba(248,245,239,0.07)" }}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto]"
          style={{ gap: "clamp(48px, 8vw, 100px)", alignItems: "start" }}>
          {/* Brand block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:24}}
            transition={{ duration: 0.8, ease: EASE }}>
            <img src={logoWhite} alt="Expert Designers"
              style={{ height: "36px", width: "auto", marginBottom: "clamp(20px, 2.5vw, 32px)",
                opacity: 0.85 }}/>
            <p style={{ fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(13px, 1.05vw, 15px)", fontWeight: 300, lineHeight: 1.8,
              color: "#F8F5EF", opacity: 0.28, maxWidth: "320px",
              marginBottom: "clamp(24px, 3vw, 36px)" }}>
              A strategic creative and growth partner. Brand, packaging, digital, and performance — built as one system.
            </p>
            <div style={{ display: "flex", alignItems: "center", gap: "20px",
              marginBottom: "clamp(20px, 2.5vw, 28px)" }}>
              <div style={{ width: "32px", height: "2px", background: "#FF5A1F", flexShrink: 0 }}/>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                letterSpacing: "0.22em", textTransform: "uppercase", color: "#F8F5EF", opacity: 0.22 }}>
                New Delhi · Roorkee · India · Est. 2021
              </span>
            </div>
            {/* Social links */}
            <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
              {socials.map(s => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
                  style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                    letterSpacing: "0.18em", textTransform: "uppercase", color: "#F8F5EF",
                    opacity: 0.3, textDecoration: "none", transition: "opacity 0.2s, color 0.2s" }}
                  onMouseEnter={e=>{e.currentTarget.style.opacity="0.85";e.currentTarget.style.color="#D9FF45"}}
                  onMouseLeave={e=>{e.currentTarget.style.opacity="0.3";e.currentTarget.style.color="#F8F5EF"}}>
                  {s.name} ↗
                </a>
              ))}
            </div>
          </motion.div>

          {/* Link columns */}
          <motion.div
            initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="grid grid-cols-2 md:grid-cols-3"
            style={{ gap: "clamp(32px, 5vw, 60px)" }}>
            {cols.map(col => (
              <div key={col.label}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px",
                  letterSpacing: "0.22em", textTransform: "uppercase", color: "#F8F5EF",
                  opacity: 0.25, marginBottom: "clamp(16px, 2vw, 22px)" }}>
                  {col.label}
                </div>
                {col.links.map(link => (
                  <a key={link.text} href={link.href}
                    style={{ display: "block", fontFamily: "'DM Sans', sans-serif",
                      fontSize: "clamp(12px, 0.95vw, 14px)", fontWeight: 300, color: "#F8F5EF",
                      opacity: 0.38, marginBottom: "10px", lineHeight: 1.5,
                      textDecoration: "none", transition: "opacity 0.2s, color 0.2s" }}
                    onMouseEnter={e=>{e.currentTarget.style.opacity="0.85";e.currentTarget.style.color="#D9FF45"}}
                    onMouseLeave={e=>{e.currentTarget.style.opacity="0.38";e.currentTarget.style.color="#F8F5EF"}}>
                    {link.text}
                  </a>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom bar */}
      <motion.div
        initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
        transition={{ duration: 0.6, delay: 0.35 }}
        style={{ padding: "clamp(18px, 2vw, 24px) 6vw",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: "12px" }}>
        <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
          letterSpacing: "0.1em", color: "#F8F5EF", opacity: 0.16 }}>
          © Expert Designers. All rights reserved.
        </span>
        <div style={{ display: "flex", gap: "clamp(16px, 2vw, 28px)" }}>
          {socials.map(s => (
            <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                letterSpacing: "0.14em", textTransform: "uppercase", color: "#F8F5EF",
                opacity: 0.18, textDecoration: "none", transition: "opacity 0.2s" }}
              onMouseEnter={e=>(e.currentTarget.style.opacity="0.65")}
              onMouseLeave={e=>(e.currentTarget.style.opacity="0.18")}>
              {s.name}
            </a>
          ))}
        </div>
      </motion.div>
    </footer>
  );
}
