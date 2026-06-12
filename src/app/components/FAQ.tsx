import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const faqs = [
  {
    q: "What industries do you work with?",
    a: "We work primarily with pharmaceutical and healthcare brands, consumer packaged goods, FMCG businesses, growth-stage startups, and B2B companies looking to elevate their market positioning. Our deepest expertise is in packaging-intensive industries — pharmaceuticals, food & beverage, personal care, and wellness.",
  },
  {
    q: "Do you only design brands?",
    a: "No. We are a complete brand-building ecosystem. Our work spans brand strategy, visual identity, packaging design, website design, UI/UX, content systems, social media, performance marketing, and growth operations. We work most effectively when we're involved across multiple disciplines simultaneously.",
  },
  {
    q: "Can you redesign an existing brand?",
    a: "Yes — brand evolution is a significant part of our work. We approach refreshes with the same rigour as new brand builds. We assess what equity already exists, what should be retained, and what needs to be rebuilt. We never change for the sake of change.",
  },
  {
    q: "Do you provide website development?",
    a: "Yes. We design and develop websites end-to-end — from UX strategy and visual design through to production-ready development. We build for performance, clarity, and conversion while maintaining full brand coherence.",
  },
  {
    q: "Can you manage social media and marketing?",
    a: "Yes. We offer content systems and ongoing social media management as part of our growth operations practice. This includes content strategy, creative production, posting cadences, performance tracking, and continuous optimisation.",
  },
  {
    q: "How do I start a project?",
    a: "The simplest way is to use the contact form below or message us directly on WhatsApp. We begin with a brief discovery conversation to understand your business, goals, and timeline — then propose a tailored engagement scope. No lengthy forms, no unnecessary delays.",
  },
];

export function FAQ() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section ref={ref} id="faq"
      style={{ background: "#F8F5EF", padding: "clamp(80px, 10vw, 140px) 6vw",
        borderTop: "1px solid rgba(17,17,17,0.08)" }}>
      <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr]"
        style={{ gap: "clamp(48px, 8vw, 120px)", alignItems: "start" }}>
        {/* Left */}
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:20}}
          transition={{ duration: 0.8, ease: EASE }} style={{ position: "sticky", top: "100px" }}>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
            letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111",
            opacity: 0.32, marginBottom: "16px" }}>Frequently Asked</div>
          <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
            fontSize: "clamp(34px, 5vw, 72px)", fontWeight: 900, lineHeight: 0.9,
            letterSpacing: "-0.01em", textTransform: "uppercase", color: "#111111",
            marginBottom: "28px" }}>
            Questions.
          </div>
          <p style={{ fontFamily: "'DM Sans', sans-serif",
            fontSize: "clamp(13px, 1vw, 15px)", fontWeight: 300, lineHeight: 1.8,
            color: "#111111", opacity: 0.42 }}>
            Still have questions? Reach out directly — we respond within 24 hours.
          </p>
          <div style={{ marginTop: "28px", display: "flex", flexDirection: "column", gap: "12px" }}>
            <a href="mailto:info@expertdesigners.in"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                letterSpacing: "0.16em", textTransform: "uppercase", color: "#FF5A1F",
                textDecoration: "none", display: "flex", alignItems: "center", gap: "8px",
                opacity: 0.8, transition: "opacity 0.2s" }}
              onMouseEnter={e=>(e.currentTarget.style.opacity="1")}
              onMouseLeave={e=>(e.currentTarget.style.opacity="0.8")}>
              <span style={{ width: "20px", height: "1px", background: "#FF5A1F" }}/>
              info@expertdesigners.in
            </a>
            <a href="https://wa.me/917060258437" target="_blank" rel="noopener noreferrer"
              style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                letterSpacing: "0.16em", textTransform: "uppercase", color: "#111111",
                textDecoration: "none", display: "flex", alignItems: "center", gap: "8px",
                opacity: 0.4, transition: "opacity 0.2s" }}
              onMouseEnter={e=>(e.currentTarget.style.opacity="0.8")}
              onMouseLeave={e=>(e.currentTarget.style.opacity="0.4")}>
              <span style={{ width: "20px", height: "1px", background: "#111111" }}/>
              +91 8171411727
            </a>
          </div>
        </motion.div>

        {/* Right: accordion */}
        <motion.div
          initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
          transition={{ duration: 0.7, delay: 0.2 }}
          style={{ borderTop: "1px solid rgba(17,17,17,0.1)" }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{ borderBottom: "1px solid rgba(17,17,17,0.1)" }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                style={{ width: "100%", background: "none", border: "none", cursor: "pointer",
                  textAlign: "left", padding: "clamp(20px, 2.5vw, 28px) 0",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  gap: "20px", transition: "opacity 0.2s" }}
                onMouseEnter={e=>(e.currentTarget.style.opacity="0.72")}
                onMouseLeave={e=>(e.currentTarget.style.opacity="1")}>
                <span style={{ fontFamily: "'Outfit', sans-serif",
                  fontSize: "clamp(14px, 1.2vw, 17px)", fontWeight: 500, lineHeight: 1.4,
                  color: "#111111", textAlign: "left" }}>{faq.q}</span>
                <motion.div animate={{ rotate: open === i ? 45 : 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  style={{ width: "26px", height: "26px", flexShrink: 0,
                    border: `1px solid ${open === i ? "#FF5A1F" : "rgba(17,17,17,0.18)"}`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    transition: "border-color 0.3s" }}>
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <line x1="5" y1="0" x2="5" y2="10" stroke={open===i?"#FF5A1F":"#111"} strokeWidth="1.2"/>
                    <line x1="0" y1="5" x2="10" y2="5" stroke={open===i?"#FF5A1F":"#111"} strokeWidth="1.2"/>
                  </svg>
                </motion.div>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.45, ease: EASE }}
                    style={{ overflow: "hidden" }}>
                    <p style={{ paddingBottom: "clamp(20px, 2.5vw, 28px)",
                      fontFamily: "'DM Sans', sans-serif",
                      fontSize: "clamp(13px, 1.05vw, 15px)", fontWeight: 300,
                      lineHeight: 1.85, color: "#111111", opacity: 0.5,
                      maxWidth: "600px" }}>{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
