import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";

const EASE = [0.16, 1, 0.3, 1] as const;

const budgets = ["Under ₹1 Lakh", "₹1–3 Lakh", "₹3–10 Lakh", "₹10–25 Lakh", "₹25 Lakh+", "Let's discuss"];
const timelines = ["ASAP", "1 month", "2–3 months", "3–6 months", "Flexible"];
const services = [
  "Brand Strategy & Identity",
  "Packaging Design",
  "Website Design & Development",
  "UI/UX Design",
  "Content & Social Media",
  "Performance Marketing",
  "Growth Operations",
  "Multiple Services",
];

interface FormState {
  name: string; company: string; email: string; phone: string;
  service: string; budget: string; timeline: string; brief: string;
}

const empty: FormState = { name: "", company: "", email: "", phone: "",
  service: "", budget: "", timeline: "", brief: "" };

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-8% 0px" });
  const [form, setForm] = useState<FormState>(empty);
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);

  const set = (k: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New Project Inquiry — ${form.company || form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nCompany: ${form.company}\nEmail: ${form.email}\nPhone: ${form.phone}\n\nService: ${form.service}\nBudget: ${form.budget}\nTimeline: ${form.timeline}\n\nProject Brief:\n${form.brief}`
    );
    window.open(`mailto:info@expertdesigners.in?subject=${subject}&body=${body}`, "_blank");
    setSubmitted(true);
  };

  const inputStyle = (field: string): React.CSSProperties => ({
    width: "100%", boxSizing: "border-box",
    background: focused === field ? "rgba(248,245,239,0.06)" : "transparent",
    border: "none", borderBottom: `1px solid ${focused === field ? "rgba(255,90,31,0.55)" : "rgba(248,245,239,0.14)"}`,
    color: "#F8F5EF", fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(14px, 1.1vw, 16px)",
    fontWeight: 300, padding: "14px 0", outline: "none",
    transition: "border-color 0.3s, background 0.3s",
    letterSpacing: "0.02em",
  });

  const labelStyle: React.CSSProperties = {
    fontFamily: "'DM Sans', sans-serif", fontSize: "9px", fontWeight: 400,
    letterSpacing: "0.22em", textTransform: "uppercase", color: "#F8F5EF",
    opacity: 0.35, display: "block", marginBottom: "8px",
  };

  return (
    <section ref={ref} id="contact"
      style={{ background: "#111111", padding: "clamp(80px, 10vw, 140px) 6vw",
        position: "relative", overflow: "hidden" }}>
      {/* Grain */}
      <svg aria-hidden xmlns="http://www.w3.org/2000/svg"
        style={{ position: "absolute", top: "-50%", left: "-50%", width: "200%", height: "200%",
          pointerEvents: "none", zIndex: 0, opacity: 0.03,
          animationName: "grainShift", animationDuration: "0.45s",
          animationTimingFunction: "steps(1)", animationIterationCount: "infinite" }}>
        <filter id="contact-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/>
          <feColorMatrix type="saturate" values="0"/>
        </filter>
        <rect width="100%" height="100%" filter="url(#contact-grain)"/>
      </svg>

      <div style={{ position: "relative", zIndex: 2 }}>
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px]"
          style={{ gap: "clamp(48px, 8vw, 112px)", alignItems: "start",
            marginBottom: "clamp(56px, 7vw, 96px)" }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={isInView?{opacity:1,y:0}:{opacity:0,y:20}}
            transition={{ duration: 0.8, ease: EASE }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
              letterSpacing: "0.22em", textTransform: "uppercase", color: "#F8F5EF",
              opacity: 0.28, marginBottom: "16px" }}>Start a Project</div>
            <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
              fontSize: "clamp(38px, 6vw, 90px)", fontWeight: 900, lineHeight: 0.88,
              letterSpacing: "-0.01em", textTransform: "uppercase", color: "#F8F5EF",
              marginBottom: "24px" }}>
              Ready to Build<br/>
              <span style={{ color: "#D9FF45" }}>Something</span><br/>
              People Remember?
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
            transition={{ duration: 0.7, delay: 0.2 }}
            style={{ paddingTop: "clamp(20px, 4vw, 52px)" }}>
            <p style={{ fontFamily: "'DM Sans', sans-serif",
              fontSize: "clamp(16px, 1.35vw, 20px)", fontWeight: 300, lineHeight: 1.8,
              color: "#F8F5EF", opacity: 0.4, marginBottom: "24px" }}>
              Tell us about your project. Our team will review your inquiry and respond within 24–48 hours.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
              <a href="mailto:info@expertdesigners.in"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                  letterSpacing: "0.16em", textTransform: "uppercase", color: "#F8F5EF",
                  opacity: 0.35, textDecoration: "none", display: "flex", alignItems: "center", gap: "10px",
                  transition: "opacity 0.2s" }}
                onMouseEnter={e=>(e.currentTarget.style.opacity="0.8")}
                onMouseLeave={e=>(e.currentTarget.style.opacity="0.35")}>
                <span style={{ width: "20px", height: "1px", background: "#FF5A1F" }}/>
                info@expertdesigners.in
              </a>
              <a href="https://wa.me/917060258437" target="_blank" rel="noopener noreferrer"
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                  letterSpacing: "0.16em", textTransform: "uppercase", color: "#F8F5EF",
                  opacity: 0.25, textDecoration: "none", display: "flex", alignItems: "center", gap: "10px",
                  transition: "opacity 0.2s" }}
                onMouseEnter={e=>(e.currentTarget.style.opacity="0.7")}
                onMouseLeave={e=>(e.currentTarget.style.opacity="0.25")}>
                <span style={{ width: "20px", height: "1px", background: "#F8F5EF" }}/>
                +91 8171411727
              </a>
            </div>
          </motion.div>
        </div>

        {/* Form / Success */}
        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div key="success"
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }} transition={{ duration: 0.7, ease: EASE }}
              style={{ textAlign: "center", padding: "clamp(60px, 8vw, 100px) 0" }}>
              <div style={{ width: "48px", height: "2px", background: "#D9FF45",
                margin: "0 auto 28px" }}/>
              <div style={{ fontFamily: "'Big Shoulders Display', sans-serif",
                fontSize: "clamp(28px, 4vw, 52px)", fontWeight: 900, lineHeight: 0.9,
                letterSpacing: "-0.01em", textTransform: "uppercase", color: "#F8F5EF",
                marginBottom: "20px" }}>
                Thank You.
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif",
                fontSize: "clamp(14px, 1.1vw, 16px)", fontWeight: 300, lineHeight: 1.8,
                color: "#F8F5EF", opacity: 0.42, maxWidth: "480px", margin: "0 auto 32px" }}>
                Thank you for reaching out. Our team will review your inquiry and get back to you within 24–48 hours.
              </p>
              <button onClick={() => { setForm(empty); setSubmitted(false); }}
                style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                  letterSpacing: "0.2em", textTransform: "uppercase", color: "#111111",
                  background: "#D9FF45", border: "none", padding: "13px 28px", cursor: "pointer",
                  transition: "background 0.3s" }}
                onMouseEnter={e=>(e.currentTarget.style.background="#FF5A1F")}
                onMouseLeave={e=>(e.currentTarget.style.background="#D9FF45")}>
                Send Another Inquiry
              </button>
            </motion.div>
          ) : (
            <motion.form key="form" onSubmit={handleSubmit}
              initial={{ opacity: 0 }} animate={isInView?{opacity:1}:{opacity:0}}
              transition={{ duration: 0.7, delay: 0.15 }}>
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2"
                style={{ gap: "clamp(24px, 4vw, 56px)", marginBottom: "clamp(24px, 4vw, 48px)" }}>
                <div>
                  <label style={labelStyle}>Full Name *</label>
                  <input required value={form.name} onChange={set("name")}
                    placeholder="Your full name"
                    onFocus={()=>setFocused("name")} onBlur={()=>setFocused(null)}
                    style={inputStyle("name")}/>
                </div>
                <div>
                  <label style={labelStyle}>Company Name</label>
                  <input value={form.company} onChange={set("company")}
                    placeholder="Your company or brand"
                    onFocus={()=>setFocused("company")} onBlur={()=>setFocused(null)}
                    style={inputStyle("company")}/>
                </div>
              </div>
              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2"
                style={{ gap: "clamp(24px, 4vw, 56px)", marginBottom: "clamp(24px, 4vw, 48px)" }}>
                <div>
                  <label style={labelStyle}>Email *</label>
                  <input required type="email" value={form.email} onChange={set("email")}
                    placeholder="your@email.com"
                    onFocus={()=>setFocused("email")} onBlur={()=>setFocused(null)}
                    style={inputStyle("email")}/>
                </div>
                <div>
                  <label style={labelStyle}>Phone Number</label>
                  <input type="tel" value={form.phone} onChange={set("phone")}
                    placeholder="+91 00000 00000"
                    onFocus={()=>setFocused("phone")} onBlur={()=>setFocused(null)}
                    style={inputStyle("phone")}/>
                </div>
              </div>
              {/* Row 3 */}
              <div className="grid grid-cols-1 md:grid-cols-3"
                style={{ gap: "clamp(24px, 4vw, 56px)", marginBottom: "clamp(24px, 4vw, 48px)" }}>
                <div>
                  <label style={labelStyle}>Service Required</label>
                  <select value={form.service} onChange={set("service")}
                    onFocus={()=>setFocused("service")} onBlur={()=>setFocused(null)}
                    style={{ ...inputStyle("service"), cursor: "pointer" }}>
                    <option value="" style={{ background: "#1a1a1a" }}>Select a service</option>
                    {services.map(s => <option key={s} value={s} style={{ background: "#1a1a1a" }}>{s}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Budget Range</label>
                  <select value={form.budget} onChange={set("budget")}
                    onFocus={()=>setFocused("budget")} onBlur={()=>setFocused(null)}
                    style={{ ...inputStyle("budget"), cursor: "pointer" }}>
                    <option value="" style={{ background: "#1a1a1a" }}>Select range</option>
                    {budgets.map(b => <option key={b} value={b} style={{ background: "#1a1a1a" }}>{b}</option>)}
                  </select>
                </div>
                <div>
                  <label style={labelStyle}>Timeline</label>
                  <select value={form.timeline} onChange={set("timeline")}
                    onFocus={()=>setFocused("timeline")} onBlur={()=>setFocused(null)}
                    style={{ ...inputStyle("timeline"), cursor: "pointer" }}>
                    <option value="" style={{ background: "#1a1a1a" }}>Select timeline</option>
                    {timelines.map(t => <option key={t} value={t} style={{ background: "#1a1a1a" }}>{t}</option>)}
                  </select>
                </div>
              </div>
              {/* Brief */}
              <div style={{ marginBottom: "clamp(36px, 5vw, 56px)" }}>
                <label style={labelStyle}>Project Brief</label>
                <textarea value={form.brief} onChange={set("brief")}
                  placeholder="Describe your project, goals, and any specific requirements..."
                  rows={4}
                  onFocus={()=>setFocused("brief")} onBlur={()=>setFocused(null)}
                  style={{ ...inputStyle("brief"), resize: "none", lineHeight: 1.7 }}/>
              </div>
              {/* Submit */}
              <div style={{ display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
                <button type="submit"
                  style={{ display: "inline-flex", alignItems: "center", gap: "14px",
                    fontFamily: "'DM Sans', sans-serif", fontSize: "10px", fontWeight: 500,
                    letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111",
                    background: "#D9FF45", border: "none", padding: "16px 36px", cursor: "pointer",
                    transition: "background 0.3s, color 0.3s" }}
                  onMouseEnter={e=>{e.currentTarget.style.background="#FF5A1F";e.currentTarget.style.color="#F8F5EF"}}
                  onMouseLeave={e=>{e.currentTarget.style.background="#D9FF45";e.currentTarget.style.color="#111111"}}>
                  Start Your Project
                  <span style={{ width: "16px", height: "1px", background: "currentColor" }}/>
                </button>
                <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                  letterSpacing: "0.12em", color: "#F8F5EF", opacity: 0.22 }}>
                  Response within 24–48 hours
                </span>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
