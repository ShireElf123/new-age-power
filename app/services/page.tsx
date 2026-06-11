"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Navigation, Footer, PageHero, Section, SectionLabel, SectionTitle, CTAButton, Divider, Noise, useInView } from "@/components/shared"
import { T, IMGS } from "@/lib/design-system"

const SERVICES_FULL = [
  {
    num:"01", title:"New Builds", spec:"10 kVA – 40 MVA", img: IMGS.mfg,
    features:["Custom design to IEC/ANSI/SANS spec","Full FAT documentation","Nationwide delivery & installation","Warranty on all units","3D CAD design included"],
    desc:"We manufacture transformers and miniature substations from 10 kVA to 40 MVA to customer specification. Every unit is built to IEC 60076, ANSI/IEEE C57, or SANS 780 standards with complete factory acceptance testing and traceability documentation."
  },
  {
    num:"02", title:"Refurbishment", spec:"16 – 40 MVA", img: IMGS.hvolt,
    features:["Complete rewind services","Oil purification & testing","Protection relay upgrades","Full load testing","Warranty options available"],
    desc:"Our refurbishment service restores transformers in the 16–40 MVA range to like-new condition. We perform complete electrical testing, oil processing, mechanical overhaul, and relay upgrades — all backed by a full warranty."
  },
  {
    num:"03", title:"RMU & Minisubs", spec:"Up to 1000 A", img: IMGS.cable,
    features:["Weatherproof enclosures","SCADA-ready architecture","Up to 1000 A busbar","Custom configurations","Urban & industrial rated"],
    desc:"Ring main units and miniature substations designed for urban distribution networks and industrial sites. Fully weatherproof, SCADA-ready, and configurable to specific site requirements."
  },
  {
    num:"04", title:"Testing & CAD", spec:"SANS 780 Certified", img: IMGS.grid,
    features:["Full electrical test suite","Thermal imaging","Relay functional testing","3D CAD modelling","Site-specific designs"],
    desc:"Comprehensive testing services covering routine, special, and type tests in accordance with SANS 780, IEC 60076, and ANSI/IEEE C57. Our 3D CAD capability enables precise custom designs for complex or constrained installation environments."
  },
  {
    num:"05", title:"Installation", spec:"Turnkey", img: IMGS.transformer,
    features:["Site preparation","Civil works coordination","Energisation & commissioning","Safety compliance","Handover documentation"],
    desc:"Turnkey installation from site preparation through to energisation and commissioning. We coordinate civil works, manage all safety compliance, and provide complete handover documentation to your operations team."
  },
  {
    num:"06", title:"Maintenance", spec:"Scheduled & Emergency", img: IMGS.factory,
    features:["Preventive maintenance plans","Emergency callout","Oil sampling & analysis","Thermal scanning","Condition reports"],
    desc:"Scheduled preventive maintenance programs and rapid emergency response to keep your transformers running at peak performance. Oil sampling, thermal scanning, and detailed condition reporting on every visit."
  },
]

function ServiceRow({ num, title, spec, desc, img, features, index }: typeof SERVICES_FULL[0] & { index: number }) {
  const { ref, inView } = useInView()
  const isEven = index % 2 === 0
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 32 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: 0.1 }}
      style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0", border: `1px solid ${T.borderSub}`, overflow: "hidden", marginBottom: "10px" }}
    >
      {/* Image side */}
      <div style={{ order: isEven ? 0 : 1, position: "relative", minHeight: "360px" }}>
        <img src={img} alt={title} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.35) saturate(0.4)", position: "absolute", inset: 0 }} />
        <div style={{ position: "absolute", inset: 0, background: isEven ? `linear-gradient(to right, transparent 60%, ${T.bgCard} 100%)` : `linear-gradient(to left, transparent 60%, ${T.bgCard} 100%)` }} />
        <div style={{ position: "absolute", top: 0, [isEven ? "left" : "right"]: 0, width: "3px", height: "100%", background: `linear-gradient(to bottom, ${T.amber}, transparent)` }} />
        <div style={{ position: "absolute", top: "20px", left: "20px", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "2px", color: T.amber }}>{num}</div>
      </div>
      {/* Content side */}
      <div style={{ order: isEven ? 1 : 0, background: T.bgCard, padding: "48px 44px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "2px", color: T.amber, marginBottom: "12px" }}>{spec}</div>
        <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(28px, 3.5vw, 40px)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-0.5px", color: T.white, marginBottom: "16px" }}>{title}</h3>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.8, color: T.dim, fontWeight: 300, marginBottom: "28px" }}>{desc}</p>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {features.map(f => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
              <div style={{ width: "4px", height: "4px", background: T.amber, flexShrink: 0 }} />
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: T.dim, fontWeight: 300 }}>{f}</span>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default function ServicesPage() {
  return (
    <div style={{ background: T.bg, color: T.white, minHeight: "100vh", cursor: "none" }}>
      <Navigation />
      <PageHero title="Our Services" subtitle="From custom new builds to full refurbishment, testing, and turnkey installation — complete power solutions for South Africa's energy infrastructure." label="Capabilities" image={IMGS.mfg} />

      <Section>
        <div style={{ marginBottom: "56px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
          <div>
            <SectionLabel>What We Deliver</SectionLabel>
            <SectionTitle>Full Service <span style={{ color: T.amber }}>Capabilities</span></SectionTitle>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "14px", lineHeight: 1.8, color: T.dim, maxWidth: "360px" }}>
            Every service backed by SANS, IEC, and ANSI compliance. Nationwide delivery and installation.
          </p>
        </div>
        {SERVICES_FULL.map((s, i) => <ServiceRow key={s.num} {...s} index={i} />)}
      </Section>

      <Divider label="Ready to start?" />

      {/* CTA */}
      <section style={{ position: "relative", overflow: "hidden", padding: "112px 48px" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMGS.city})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.1) saturate(0.3)" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, ${T.bg} 0%, transparent 20%, transparent 80%, ${T.bg} 100%)` }} />
        <Noise opacity={0.04} />
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ position: "relative", zIndex: 2, maxWidth: "700px", margin: "0 auto", textAlign: "center" }}
        >
          <SectionLabel align="center">Get Started</SectionLabel>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(40px, 6.5vw, 80px)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.9, letterSpacing: "-1.5px", marginBottom: "20px", marginTop: "12px" }}>
            Request a <span style={{ color: T.amber }}>Quote Today</span>
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "15px", lineHeight: 1.75, color: T.dim, marginBottom: "44px" }}>
            Tell us what you need. We'll respond with a full specification and competitive price within 24 hours.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <CTAButton href="/contact">Request a Quote</CTAButton>
            <CTAButton href="/compliance" variant="secondary">View Compliance</CTAButton>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}
