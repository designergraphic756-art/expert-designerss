import { CustomCursor } from "./components/CustomCursor";
import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Marquee } from "./components/Marquee";
import { Manifesto } from "./components/Manifesto";
import { Potential } from "./components/Potential";
import { Journey } from "./components/Journey";
import { ServiceSection } from "./components/ServiceSection";
import { Expertise } from "./components/Expertise";
import { Process } from "./components/Process";
import { WhyUs } from "./components/WhyUs";
import { Results } from "./components/Results";
import { Clients } from "./components/Clients";
import { Team } from "./components/Team";
import { Founder } from "./components/Founder";
import { FAQ } from "./components/FAQ";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

const services = [
  {
    id: "branding",
    sectionNum: "05",
    sectionLabel: "Branding",
    number: "01",
    title: "Branding",
    description:
      "Identity systems that don't just represent your brand — they define its market position, create desire, and build the kind of recognition that compounds over decades.",
    services: [
      "Brand Strategy",
      "Visual Identity",
      "Brand Guidelines",
      "Logo & Mark Design",
      "Naming & Messaging",
      "Brand Architecture",
    ],
    dark: false,
  },
  {
    id: "packaging",
    sectionNum: "06",
    sectionLabel: "Packaging",
    number: "02",
    title: "Packaging",
    description:
      "Packaging that performs on shelf and in hand. Structural intelligence meets visual brilliance — because the box is often the first and most powerful brand touchpoint your customer ever has.",
    services: [
      "Structural Design",
      "Label & Sleeve Design",
      "Dieline Creation",
      "Production Specifications",
      "Material Consultation",
      "Retail Packaging Systems",
    ],
    dark: true,
  },
  {
    id: "digital",
    sectionNum: "07",
    sectionLabel: "Digital",
    number: "03",
    title: "Digital",
    description:
      "Digital presences built around clarity, conversion, and brand coherence. Websites and interfaces designed to work as hard for your brand as your best salesperson.",
    services: [
      "Website Design",
      "UI/UX Design",
      "Web Development",
      "Landing Pages",
      "Product Interfaces",
      "Digital Brand Systems",
    ],
    dark: false,
  },
  {
    id: "marketing",
    sectionNum: "08",
    sectionLabel: "Marketing",
    number: "04",
    title: "Marketing",
    description:
      "Campaigns built to convert. Content built to compound. Digital performance designed around brand equity — so every impression strengthens your market position while driving measurable return.",
    services: [
      "Digital Campaigns",
      "Social Strategy",
      "Performance Marketing",
      "Content Production",
      "OOH & Media",
      "Analytics & Reporting",
    ],
    dark: true,
  },
];

export default function App() {
  return (
    <>
      {/* Premium custom cursor — desktop only */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      <div style={{ background: "#F8F5EF", minHeight: "100vh" }}>
        <Nav />

        {/* 01 — Hero */}
        <Hero />

        {/* Kinetic marquee strip */}
        <Marquee dark={true} />

        {/* 02 — Manifesto */}
        <Manifesto />

        {/* Reversed marquee */}
        <Marquee dark={false} reversed={true} />

        {/* 03 — Brand Potential */}
        <Potential />

        {/* 04 — Brand to Growth Journey */}
        <Journey />

        {/* 05–08 — Services */}
        {services.map((s) => (
          <ServiceSection
            key={s.id}
            id={s.id}
            sectionNum={s.sectionNum}
            sectionLabel={s.sectionLabel}
            number={s.number}
            title={s.title}
            description={s.description}
            services={s.services}
            dark={s.dark}
          />
        ))}

        {/* 09 — Expertise */}
        <Expertise />

        {/* 10 — How We Work */}
        <Process />

        {/* 11 — Why Clients Work With Us */}
        <WhyUs />

        {/* 12 — Results */}
        <Results />

        {/* 13 — Clients */}
        <Clients />

        {/* 14 — Team */}
        <Team />

        {/* 15 — Founder */}
        <Founder />

        {/* 16 — FAQ */}
        <FAQ />

        {/* 17 — Contact */}
        <Contact />

        {/* Footer */}
        <Footer />
      </div>
    </>
  );
}
