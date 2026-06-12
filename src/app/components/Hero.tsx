import { useState, useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import logoWhite from "../../imports/Expert_Designer_Logo-01.png";

const EASE = [0.16, 1, 0.3, 1] as const;
// 90–120px — premium proportion, not excess
const HEADLINE_SIZE = "clamp(52px, 7.5vw, 118px)";
const WA_LINK = "https://wa.me/917060258437";

const sequence = [
  {
    id: "s0",
    lines: [
      { text: "WE DESIGN", ghost: false },
      { text: "EVERYTHING", ghost: false },
      { text: "FOR EVERYONE.", lime: true },
    ],
    duration: 2800,
  },
  {
    id: "s1",
    lines: [
      { text: "WE BUILD BRANDS", ghost: false },
      { text: "PEOPLE REMEMBER.", accent: true },
    ],
    duration: 2800,
  },
  {
    id: "s2",
    lines: [
      { text: "BRAND. PACKAGING.", ghost: false },
      { text: "DIGITAL. GROWTH.", ghost: false },
      { text: "CONNECTED AS ONE SYSTEM.", lime: true },
    ],
    duration: 2800,
  },
];

/* ─── Atmospheric background — 2–4% opacity ─── */
function AtmosphericBg() {
  return (
    <div style={{ position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1 }}>
      <svg aria-hidden style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
        viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" fill="none">
        {/* Construction grid */}
        {[1,2,3,4,5,6,7,8,9,10,11].map(i=>(
          <line key={`v${i}`} x1={i*120} y1="0" x2={i*120} y2="900" stroke="#F8F5EF" strokeWidth="0.5" opacity="0.022"/>
        ))}
        {[1,2,3,4,5,6,7].map(i=>(
          <line key={`h${i}`} x1="0" y1={i*112} x2="1440" y2={i*112} stroke="#F8F5EF" strokeWidth="0.5" opacity="0.022"/>
        ))}
        {/* Packaging dieline fragment — top right */}
        <g opacity="0.026">
          <rect x="930" y="50" width="300" height="420" stroke="#F8F5EF" strokeWidth="0.7"/>
          <rect x="850" y="50" width="80" height="420" stroke="#F8F5EF" strokeWidth="0.4"/>
          <rect x="1230" y="50" width="80" height="420" stroke="#F8F5EF" strokeWidth="0.4"/>
          <path d="M930 50 L888 -10 L1272 -10 L1230 50" stroke="#F8F5EF" strokeWidth="0.5" strokeDasharray="8 5"/>
          <path d="M930 470 L888 530 L1272 530 L1230 470" stroke="#F8F5EF" strokeWidth="0.5" strokeDasharray="8 5"/>
          <line x1="930" y1="50" x2="930" y2="470" stroke="#F8F5EF" strokeWidth="0.3" strokeDasharray="4 4"/>
          <line x1="1230" y1="50" x2="1230" y2="470" stroke="#F8F5EF" strokeWidth="0.3" strokeDasharray="4 4"/>
          <rect x="970" y="155" width="220" height="175" stroke="#00C8E8" strokeWidth="0.5"/>
          <rect x="930" y="50" width="300" height="48" fill="rgba(0,200,232,0.04)"/>
          {[0,1,2,3].map(i=>(
            <line key={i} x1="985" y1={200+i*28} x2={1150-i*14} y2={200+i*28}
              stroke="#F8F5EF" strokeWidth={i===0?"0.7":"0.3"}/>
          ))}
          {["#00C8E8","#D9FF45","#F8F5EF","rgba(0,200,232,0.5)","rgba(217,255,69,0.5)","rgba(248,245,239,0.3)"].map((c,i)=>(
            <rect key={i} x={970+i*36.7} y="356" width="36.7" height="12" fill={c}/>
          ))}
          <line x1="840" y1="-22" x2="860" y2="-22" stroke="#00C8E8" strokeWidth="0.7"/>
          <line x1="850" y1="-32" x2="850" y2="-12" stroke="#00C8E8" strokeWidth="0.7"/>
          <line x1="1274" y1="-22" x2="1294" y2="-22" stroke="#00C8E8" strokeWidth="0.7"/>
          <line x1="1284" y1="-32" x2="1284" y2="-12" stroke="#00C8E8" strokeWidth="0.7"/>
        </g>
        {/* Brand construction zone — bottom left */}
        <g opacity="0.02">
          <circle cx="160" cy="740" r="110" stroke="#F8F5EF" strokeWidth="0.5" fill="none"/>
          <circle cx="160" cy="740" r="72" stroke="#F8F5EF" strokeWidth="0.3" fill="none"/>
          <circle cx="160" cy="740" r="36" stroke="#F8F5EF" strokeWidth="0.3" fill="none"/>
          <line x1="30" y1="740" x2="290" y2="740" stroke="#F8F5EF" strokeWidth="0.3" strokeDasharray="5 4"/>
          <line x1="160" y1="610" x2="160" y2="870" stroke="#F8F5EF" strokeWidth="0.3" strokeDasharray="5 4"/>
          <rect x="70" y="650" width="180" height="180" stroke="#D9FF45" strokeWidth="0.35" strokeDasharray="6 5"/>
        </g>
        {/* Measurement indicators */}
        <g opacity="0.028">
          <line x1="56" y1="56" x2="180" y2="56" stroke="#F8F5EF" strokeWidth="0.5"/>
          <line x1="56" y1="52" x2="56" y2="60" stroke="#F8F5EF" strokeWidth="0.5"/>
          <line x1="180" y1="52" x2="180" y2="60" stroke="#F8F5EF" strokeWidth="0.5"/>
          <line x1="56" y1="75" x2="56" y2="175" stroke="#F8F5EF" strokeWidth="0.5"/>
          <line x1="52" y1="75" x2="60" y2="75" stroke="#F8F5EF" strokeWidth="0.5"/>
          <line x1="52" y1="175" x2="60" y2="175" stroke="#F8F5EF" strokeWidth="0.5"/>
        </g>
        {/* Micro typography */}
        <g opacity="0.028" fontFamily="'DM Sans', monospace" fontSize="7" letterSpacing="0.18em" fill="#F8F5EF">
          <text x="64" y="848" transform="rotate(-90 64 848)">BRAND · SYSTEM · A</text>
          <text x="1378" y="190" transform="rotate(90 1378 190)">PACKAGING · DIELINE · 01</text>
          <text x="940" y="876">EXPERT DESIGNERS · EST. 2021 · NEW DELHI · ROORKEE</text>
          <text x="64" y="50">ED — BRAND STRATEGY · PACKAGING · DIGITAL · GROWTH</text>
        </g>
        {/* Corner marks */}
        <g stroke="#00C8E8" strokeWidth="0.6" opacity="0.038">
          <line x1="22" y1="22" x2="52" y2="22"/><line x1="22" y1="22" x2="22" y2="52"/>
          <line x1="1418" y1="22" x2="1388" y2="22"/><line x1="1418" y1="22" x2="1418" y2="52"/>
          <line x1="22" y1="878" x2="52" y2="878"/><line x1="22" y1="878" x2="22" y2="848"/>
          <line x1="1418" y1="878" x2="1388" y2="878"/><line x1="1418" y1="878" x2="1418" y2="848"/>
        </g>
        {/* Growth curve fragment — right edge */}
        <g opacity="0.022">
          <path d="M1380 880 C1395 880 1405 850 1415 810 C1425 770 1430 710 1438 640 C1440 590 1440 530 1440 470"
            stroke="#D9FF45" strokeWidth="1.2" fill="none"/>
        </g>
      </svg>
    </div>
  );
}

/* ─── Right-side scene visual ─── */
function SceneVisual({ phase }: { phase: string }) {
  return (
    <div className="hidden lg:flex" style={{ position: "absolute", top: 0, right: 0, bottom: 0,
      width: "36vw", pointerEvents: "none", alignItems: "center", justifyContent: "center",
      zIndex: 2, overflow: "hidden" }}>
      <AnimatePresence mode="wait">
        {(phase === "s0" || phase === "logo") && (
          <motion.svg key="v0" viewBox="0 0 400 460" fill="none"
            style={{ width: "clamp(200px, 28vw, 360px)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}>
            {/* Brand construction grid */}
            {[1,2,3,4,5].map(i=>(<line key={`v${i}`} x1={40+i*64} y1="20" x2={40+i*64} y2="440" stroke="rgba(248,245,239,0.04)" strokeWidth="0.5"/>))}
            {[1,2,3,4,5,6].map(i=>(<line key={`h${i}`} x1="40" y1={20+i*70} x2="360" y2={20+i*70} stroke="rgba(248,245,239,0.04)" strokeWidth="0.5"/>))}
            <rect x="120" y="50" width="160" height="160" stroke="rgba(248,245,239,0.18)" strokeWidth="0.7"/>
            <rect x="108" y="38" width="184" height="184" stroke="rgba(217,255,69,0.16)" strokeWidth="0.4" strokeDasharray="6 5"/>
            <circle cx="200" cy="130" r="64" stroke="rgba(0,200,232,0.35)" strokeWidth="0.8" fill="none"/>
            <circle cx="200" cy="130" r="42" stroke="rgba(0,200,232,0.18)" strokeWidth="0.4" fill="none"/>
            <circle cx="200" cy="130" r="20" stroke="rgba(0,200,232,0.12)" strokeWidth="0.4" fill="none"/>
            <line x1="120" y1="130" x2="280" y2="130" stroke="rgba(248,245,239,0.08)" strokeWidth="0.4" strokeDasharray="5 4"/>
            <line x1="200" y1="50" x2="200" y2="210" stroke="rgba(248,245,239,0.08)" strokeWidth="0.4" strokeDasharray="5 4"/>
            {["#00C8E8","#D9FF45","#F8F5EF","rgba(248,245,239,0.25)","#111"].map((c,i)=>(
              <circle key={i} cx={86+i*56} cy="270" r="15" fill={c} opacity={0.85}/>
            ))}
            <rect x="40" y="310" width="320" height="68" stroke="rgba(248,245,239,0.07)" fill="rgba(248,245,239,0.02)"/>
            <text x="52" y="355" fontFamily="'Big Shoulders Display',sans-serif" fontSize="30"
              fontWeight="900" fill="rgba(248,245,239,0.14)" letterSpacing="-0.01em">HEADLINE</text>
            <rect x="40" y="396" width="100" height="52" stroke="rgba(248,245,239,0.09)" strokeWidth="0.4"/>
            <rect x="150" y="396" width="100" height="52" stroke="rgba(248,245,239,0.09)" strokeWidth="0.4"/>
            <rect x="260" y="396" width="100" height="52" stroke="rgba(217,255,69,0.18)" strokeWidth="0.5"/>
          </motion.svg>
        )}
        {phase === "s1" && (
          <motion.svg key="v1" viewBox="0 0 400 460" fill="none"
            style={{ width: "clamp(200px, 28vw, 360px)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}>
            {/* Packaging dieline */}
            <rect x="90" y="80" width="220" height="300" stroke="rgba(248,245,239,0.2)" strokeWidth="0.9"/>
            <rect x="18" y="80" width="72" height="300" stroke="rgba(248,245,239,0.09)" strokeWidth="0.5"/>
            <rect x="310" y="80" width="72" height="300" stroke="rgba(248,245,239,0.09)" strokeWidth="0.5"/>
            <path d="M90 80 L54 30 L346 30 L310 80" stroke="rgba(248,245,239,0.13)" strokeWidth="0.6" strokeDasharray="7 5"/>
            <path d="M90 380 L54 430 L346 430 L310 380" stroke="rgba(248,245,239,0.13)" strokeWidth="0.6" strokeDasharray="7 5"/>
            <line x1="90" y1="80" x2="90" y2="380" stroke="rgba(248,245,239,0.08)" strokeWidth="0.3" strokeDasharray="4 4"/>
            <line x1="310" y1="80" x2="310" y2="380" stroke="rgba(248,245,239,0.08)" strokeWidth="0.3" strokeDasharray="4 4"/>
            <rect x="90" y="80" width="220" height="46" fill="rgba(0,200,232,0.07)"/>
            <rect x="118" y="145" width="164" height="162" stroke="rgba(0,200,232,0.35)" strokeWidth="0.7"/>
            {[0,1,2,3].map(i=>(<line key={i} x1="132" y1={175+i*26} x2={255-i*12} y2={175+i*26} stroke="rgba(248,245,239,0.18)" strokeWidth={i===0?"1":"0.4"}/>))}
            {["#00C8E8","#D9FF45","#F8F5EF","rgba(0,200,232,0.45)","rgba(217,255,69,0.45)","rgba(248,245,239,0.3)"].map((c,i)=>(
              <rect key={i} x={118+i*27.3} y="330" width="27.3" height="12" fill={c} opacity={0.8}/>
            ))}
            <rect x="90" y="80" width="220" height="5" fill="#D9FF45" opacity="0.4"/>
            <g stroke="rgba(0,200,232,0.45)" strokeWidth="0.7">
              <line x1="3" y1="16" x2="18" y2="16"/><line x1="10" y1="9" x2="10" y2="23"/>
              <line x1="382" y1="16" x2="397" y2="16"/><line x1="389" y1="9" x2="389" y2="23"/>
            </g>
          </motion.svg>
        )}
        {(phase === "s2" || phase === "final") && (
          <motion.svg key="v2" viewBox="0 0 400 460" fill="none"
            style={{ width: "clamp(200px, 28vw, 360px)" }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.9 }}>
            {/* Growth dashboard */}
            <rect x="28" y="30" width="344" height="400" stroke="rgba(248,245,239,0.16)" strokeWidth="0.7" rx="2"/>
            <rect x="28" y="30" width="344" height="26" fill="rgba(248,245,239,0.05)"/>
            <circle cx="44" cy="43" r="4" fill="rgba(0,200,232,0.5)"/>
            <circle cx="58" cy="43" r="4" fill="rgba(217,255,69,0.4)"/>
            <circle cx="72" cy="43" r="4" fill="rgba(248,245,239,0.15)"/>
            {[{l:"REACH",v:"2.4M",c:"rgba(248,245,239,0.8)",x:40},{l:"LEADS",v:"12.8K",c:"#D9FF45",x:152},{l:"RECALL",v:"87%",c:"#00C8E8",x:264}].map((k,i)=>(
              <g key={i}>
                <rect x={k.x} y="74" width="96" height="56" stroke="rgba(248,245,239,0.09)" fill="rgba(248,245,239,0.02)"/>
                <text x={k.x+10} y="96" fontFamily="'DM Sans',sans-serif" fontSize="7" fill="rgba(248,245,239,0.3)" letterSpacing="0.1em">{k.l}</text>
                <text x={k.x+10} y="117" fontFamily="'Big Shoulders Display',sans-serif" fontSize="17" fontWeight="700" fill={k.c}>{k.v}</text>
              </g>
            ))}
            {[252,220,188].map((y,i)=>(<line key={i} x1="40" y1={y} x2="372" y2={y} stroke="rgba(248,245,239,0.05)" strokeWidth="0.5"/>))}
            {[28,42,36,58,50,74,66,86,80,100].map((h,i)=>(
              <rect key={i} x={44+i*32} y={252-h} width="20" height={h}
                fill={i>=7?"rgba(217,255,69,0.5)":`rgba(0,200,232,${0.12+i*0.04})`}/>
            ))}
            <polyline points={[28,42,36,58,50,74,66,86,80,100].map((h,i)=>`${54+i*32},${252-h}`).join(" ")}
              stroke="#D9FF45" strokeWidth="1.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
            {[{l:"DIGITAL",p:72,c:"#D9FF45"},{l:"OOH",p:48,c:"#00C8E8"},{l:"PRINT",p:61,c:"rgba(248,245,239,0.5)"},{l:"SOCIAL",p:85,c:"#D9FF45"}].map((ch,i)=>(
              <g key={i} transform={`translate(40,${270+i*26})`}>
                <text fontFamily="'DM Sans',sans-serif" fontSize="7" fill="rgba(248,245,239,0.28)" letterSpacing="0.1em" y="9">{ch.l}</text>
                <rect x="56" y="0" width="240" height="9" fill="rgba(248,245,239,0.04)"/>
                <rect x="56" y="0" width={240*ch.p/100} height="9" fill={ch.c} opacity="0.5"/>
              </g>
            ))}
          </motion.svg>
        )}
      </AnimatePresence>
    </div>
  );
}

function LogoIntro() {
  return (
    <motion.div
      initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.03 }} transition={{ duration: 1.0, ease: EASE }}
      style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", zIndex: 3 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.4 }}
        animate={{ opacity: [0, 0.2, 0.1], scale: [0.4, 1.2, 1.0] }}
        transition={{ duration: 3.0, ease: "easeOut", delay: 0.3 }}
        style={{ position: "absolute", width: "clamp(260px, 34vw, 460px)",
          height: "clamp(260px, 34vw, 460px)", borderRadius: "50%", pointerEvents: "none",
          background: "radial-gradient(circle, rgba(0,200,232,0.35) 0%, rgba(217,255,69,0.14) 45%, transparent 70%)",
          filter: "blur(65px)" }}/>
      <motion.img src={logoWhite} alt="Expert Designers"
        initial={{ opacity: 0, scale: 0.82 }} animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.15, ease: EASE }}
        style={{ width: "clamp(90px, 13vw, 170px)", height: "auto", display: "block",
          position: "relative", zIndex: 2, filter: "drop-shadow(0 0 24px rgba(0,200,232,0.15))" }}/>
      <motion.div
        initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1.2, ease: EASE }}
        style={{ marginTop: "clamp(16px, 2.5vh, 26px)", fontFamily: "'DM Sans', sans-serif",
          fontSize: "clamp(8px, 0.75vw, 10px)", fontWeight: 400, letterSpacing: "0.5em",
          textTransform: "uppercase", color: "#F8F5EF", opacity: 0.28, position: "relative", zIndex: 2 }}>
        Expert Designers
      </motion.div>
      <motion.div
        initial={{ scaleX: 0 }} animate={{ scaleX: 1 }}
        transition={{ duration: 1.0, delay: 1.4, ease: EASE }}
        style={{ marginTop: "14px", width: "clamp(48px, 6vw, 80px)", height: "1px",
          background: "linear-gradient(to right, transparent, rgba(0,200,232,0.4), transparent)",
          transformOrigin: "center", position: "relative", zIndex: 2 }}/>
    </motion.div>
  );
}

function GradientOrbs() {
  return (
    <>
      <motion.div
        animate={{ x: ["0%","6%","-3%","0%"], y: ["0%","-4%","2.5%","0%"] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        style={{ position: "absolute", top: "-20%", right: "-8%", width: "50vw", height: "50vw",
          borderRadius: "50%", pointerEvents: "none", zIndex: 1,
          background: "radial-gradient(circle, rgba(0,200,232,0.07) 0%, transparent 65%)", filter: "blur(80px)" }}/>
      <motion.div
        animate={{ x: ["0%","-4%","3%","0%"], y: ["0%","3%","-2%","0%"] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut", delay: 4 }}
        style={{ position: "absolute", bottom: "-25%", left: "-12%", width: "44vw", height: "44vw",
          borderRadius: "50%", pointerEvents: "none", zIndex: 1,
          background: "radial-gradient(circle, rgba(217,255,69,0.07) 0%, transparent 60%)", filter: "blur(90px)" }}/>
    </>
  );
}

function GrainOverlay() {
  return (
    <svg aria-hidden xmlns="http://www.w3.org/2000/svg"
      style={{ position: "absolute", top: "-50%", left: "-50%", width: "200%", height: "200%",
        pointerEvents: "none", zIndex: 5, opacity: 0.035,
        animationName: "grainShift", animationDuration: "0.45s",
        animationTimingFunction: "steps(1)", animationIterationCount: "infinite" }}>
      <filter id="hero-grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <rect width="100%" height="100%" filter="url(#hero-grain)"/>
    </svg>
  );
}

function LineBlock({ text, ghost, accent, lime, delay: _delay }:
  { text: string; ghost?: boolean; accent?: boolean; lime?: boolean; delay?: number }) {
  const color = lime ? "#D9FF45" : accent ? "#00C8E8" : ghost ? "rgba(248,245,239,0.16)" : "#F8F5EF";
  return (
    <div style={{ overflow: "hidden", display: "block" }}>
      <motion.div
        initial={{ y: "106%", skewY: 0.7 }}
        animate={{ y: "0%", skewY: 0 }}
        exit={{ y: "-108%", skewY: -0.5 }}
        transition={{ duration: 0.95, ease: EASE }}
        style={{ display: "block", fontFamily: "'Big Shoulders Display', sans-serif",
          fontSize: HEADLINE_SIZE, fontWeight: 900, lineHeight: 0.9,
          letterSpacing: "-0.015em", textTransform: "uppercase", color }}
      >
        {text}
      </motion.div>
    </div>
  );
}

export function Hero() {
  const [phase, setPhase] = useState<"logo" | "s0" | "s1" | "s2" | "final">("logo");
  const [showBody, setShowBody] = useState(false);

  useEffect(() => {
    let t = 3200;
    const t0 = setTimeout(() => setPhase("s0"), t); t += sequence[0].duration;
    const t1 = setTimeout(() => setPhase("s1"), t); t += sequence[1].duration;
    const t2 = setTimeout(() => setPhase("s2"), t); t += sequence[2].duration;
    const t3 = setTimeout(() => setPhase("final"), t);
    const t4 = setTimeout(() => setShowBody(true), t + 900);
    return () => { [t0,t1,t2,t3,t4].forEach(clearTimeout); };
  }, []);

  return (
    <section id="hero" style={{ minHeight: "100vh", background: "#080808", position: "relative",
      overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center",
      alignItems: "flex-start", padding: "clamp(80px, 10vh, 110px) 6vw clamp(60px, 8vh, 90px)" }}>

      <AtmosphericBg/>
      <GradientOrbs/>
      <GrainOverlay/>

      <AnimatePresence>{phase === "logo" && <LogoIntro/>}</AnimatePresence>

      {phase !== "logo" && (
        <>
          <div style={{ position: "relative", zIndex: 6, maxWidth: "58vw" }}>
            <AnimatePresence mode="wait">
              {phase === "s0" && (
                <motion.div key="s0" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                  {sequence[0].lines.map((l, i) => <LineBlock key={i} {...l}/>)}
                </motion.div>
              )}
              {phase === "s1" && (
                <motion.div key="s1" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                  {sequence[1].lines.map((l, i) => <LineBlock key={i} {...l}/>)}
                </motion.div>
              )}
              {phase === "s2" && (
                <motion.div key="s2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }} transition={{ duration: 0.45 }}>
                  {sequence[2].lines.map((l, i) => <LineBlock key={i} {...l}/>)}
                </motion.div>
              )}
              {phase === "final" && (
                <motion.div key="final" initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, ease: EASE }}>
                  <div style={{ overflow: "hidden", display: "block" }}>
                    <motion.div initial={{ y: "106%" }} animate={{ y: "0%" }}
                      transition={{ duration: 0.95, ease: EASE }}
                      style={{ display: "block", fontFamily: "'Big Shoulders Display', sans-serif",
                        fontSize: HEADLINE_SIZE, fontWeight: 900, lineHeight: 0.9,
                        letterSpacing: "-0.015em", textTransform: "uppercase", color: "#F8F5EF" }}>
                      WE BUILD BRANDS
                    </motion.div>
                  </div>
                  <div style={{ overflow: "hidden", display: "block" }}>
                    <motion.div initial={{ y: "106%" }} animate={{ y: "0%" }}
                      transition={{ duration: 0.95, delay: 0.08, ease: EASE }}
                      style={{ display: "block", fontFamily: "'Big Shoulders Display', sans-serif",
                        fontSize: HEADLINE_SIZE, fontWeight: 900, lineHeight: 0.9,
                        letterSpacing: "-0.015em", textTransform: "uppercase", color: "#00C8E8" }}>
                      PEOPLE REMEMBER.
                    </motion.div>
                  </div>

                  <AnimatePresence>
                    {showBody && (
                      <motion.div
                        initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.85, ease: EASE }}>
                        <p style={{ marginTop: "clamp(24px, 3.5vh, 36px)",
                          fontFamily: "'DM Sans', sans-serif",
                          fontSize: "clamp(15px, 1.2vw, 18px)", fontWeight: 300, lineHeight: 1.8,
                          color: "#F8F5EF", opacity: 0.42, maxWidth: "500px" }}>
                          Expert Designers partners with ambitious businesses to build premium identities,
                          packaging systems, digital experiences, and growth-focused creative ecosystems
                          designed for long-term impact.
                        </p>
                        <div style={{ marginTop: "clamp(28px, 4vh, 40px)", display: "flex",
                          alignItems: "center", gap: "clamp(12px, 1.5vw, 18px)", flexWrap: "wrap" }}>
                          <a href="#work"
                            style={{ display: "inline-flex", alignItems: "center", gap: "12px",
                              fontFamily: "'DM Sans', sans-serif", fontSize: "10px", fontWeight: 500,
                              letterSpacing: "0.22em", textTransform: "uppercase", color: "#111111",
                              background: "#D9FF45", padding: "13px 28px", textDecoration: "none",
                              transition: "background 0.3s ease, color 0.3s ease" }}
                            onMouseEnter={e=>{e.currentTarget.style.background="#00C8E8";e.currentTarget.style.color="#111111"}}
                            onMouseLeave={e=>{e.currentTarget.style.background="#D9FF45";e.currentTarget.style.color="#111111"}}>
                            View Selected Expertise
                            <span style={{ width: "12px", height: "1px", background: "currentColor", display: "block" }}/>
                          </a>
                          <a href={WA_LINK} target="_blank" rel="noopener noreferrer"
                            style={{ display: "inline-flex", alignItems: "center", gap: "12px",
                              fontFamily: "'DM Sans', sans-serif", fontSize: "10px", fontWeight: 500,
                              letterSpacing: "0.22em", textTransform: "uppercase", color: "#F8F5EF",
                              background: "transparent", border: "1px solid rgba(248,245,239,0.18)",
                              padding: "13px 28px", textDecoration: "none",
                              transition: "border-color 0.3s, color 0.3s" }}
                            onMouseEnter={e=>{e.currentTarget.style.borderColor="#00C8E8";e.currentTarget.style.color="#00C8E8"}}
                            onMouseLeave={e=>{e.currentTarget.style.borderColor="rgba(248,245,239,0.18)";e.currentTarget.style.color="#F8F5EF"}}>
                            Start a Project
                            <span style={{ width: "12px", height: "1px", background: "currentColor", display: "block" }}/>
                          </a>
                        </div>
                        <p style={{ marginTop: "clamp(24px, 3.5vh, 36px)",
                          fontFamily: "'DM Sans', sans-serif", fontSize: "10px",
                          letterSpacing: "0.15em", color: "#F8F5EF", opacity: 0.18,
                          maxWidth: "460px", lineHeight: 1.7, textTransform: "uppercase" }}>
                          Trusted by teams across healthcare, packaging, consumer products, and growth-driven businesses.
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right-side visual */}
          <SceneVisual phase={phase}/>
        </>
      )}

      {/* Bottom bar */}
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        padding: "0 6vw 22px", zIndex: 10 }}>
        <div style={{ display: "flex", gap: "8px" }}>
          {phase !== "logo" && ["s0","s1","s2","final"].map((p, i) => (
            <div key={i} style={{ width: phase === p ? "22px" : "5px", height: "2px",
              background: phase === p ? "#D9FF45" : "#F8F5EF",
              opacity: phase === p ? 1 : 0.14,
              transition: "width 0.4s ease, opacity 0.4s ease" }}/>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "clamp(16px, 2.5vw, 32px)" }}>
          <a href="mailto:info@expertdesigners.in"
            style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "9px", letterSpacing: "0.18em",
              textTransform: "uppercase", color: "#F8F5EF", opacity: 0.2, textDecoration: "none",
              transition: "opacity 0.2s" }}
            onMouseEnter={e=>(e.currentTarget.style.opacity="0.5")}
            onMouseLeave={e=>(e.currentTarget.style.opacity="0.2")}>
            info@expertdesigners.in
          </a>
          <div style={{ display: "flex", alignItems: "center", gap: "10px",
            fontFamily: "'DM Sans', sans-serif", fontSize: "9px", letterSpacing: "0.24em",
            textTransform: "uppercase", color: "#F8F5EF", opacity: 0.17 }}>
            <span>Scroll</span>
            <div style={{ width: "32px", height: "1px", background: "#F8F5EF" }}/>
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "1px",
        background: "rgba(248,245,239,0.05)" }}/>
    </section>
  );
}
