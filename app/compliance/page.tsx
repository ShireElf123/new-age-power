"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Navigation, Footer, PageHero, Section, SectionLabel, SectionTitle, CTAButton, Divider, Noise, useInView } from "@/components/shared"
import { T, IMGS } from "@/lib/design-system"

const STANDARDS = [
  { code:"SANS 780",   label:"Distribution Transformers",   desc:"South African National Standard for distribution transformers up to 200 MVA." },
  { code:"IEC 60076",  label:"Power Transformers",          desc:"International Electrotechnical Commission standard covering all aspects of power transformer design and testing." },
  { code:"ANSI/IEEE",  label:"C57 Series",                  desc:"American National Standards Institute series covering transformer performance, testing, and application." },
  { code:"Eskom NRS",  label:"Network & Reticulation Spec", desc:"Eskom's network reticulation specification for grid-connected equipment. Fully compliant for utility procurement." },
  { code:"City Power", label:"Approved Supplier",           desc:"Approved supplier status with City Power Johannesburg for distribution equipment procurement." },
  { code:"B-BBEE",     label:"Level Compliant",             desc:"Broad-Based Black Economic Empowerment alignment supporting government and municipal procurement requirements." },
  { code:"SABS",       label:"Mark Certified",              desc:"South African Bureau of Standards mark certification for applicable product categories." },
  { code:"OHS Act",    label:"85 of 1993",                  desc:"Full compliance with the Occupational Health and Safety Act No. 85 of 1993 in all manufacturing and installation activities." },
]

const LOCAL_CONTENT = [
  { value:"70%", label:"Local Content Target",       desc:"Materials and components sourced from South African suppliers as part of our local content roadmap." },
  { value:"100%", label:"SA-Based Manufacturing",    desc:"All manufacturing, refurbishment, and testing performed at our Boksburg facility." },
  { value:"B-BBEE", label:"Transformation Aligned",  desc:"Procurement and employment practices aligned to B-BBEE requirements." },
  { value:"CIDB", label:"Construction Compliance",   desc:"Construction Industry Development Board compliance for applicable installation contracts." },
]

function StandardCard({ code, label, desc, index }: typeof STANDARDS[0] & { index: number }) {
  const { ref, inView } = useInView()
  const [hov, setHov] = useState(false)
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.45, delay: index * 0.05 }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: T.bg, padding: "28px 24px", position: "relative", border: `1px solid ${hov ? T.border : "transparent"}`, transition: "border-color 0.25s" }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, width: "3px", height: hov ? "100%" : "32px", background: T.amber, transition: "height 0.3s ease" }} />
      <div style={{ paddingLeft: "16px" }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "22px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px", color: T.white, marginBottom: "4px" }}>{code}</div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2px", color: T.amber, textTransform: "uppercase", marginBottom: "12px" }}>{label}</div>
        <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", lineHeight: 1.7, color: T.dim, fontWeight: 300 }}>{desc}</p>
      </div>
    </motion.div>
  )
}

export default function CompliancePage() {
  return (
    <div style={{ background: T.bg, color: T.white, minHeight: "100vh", cursor: "none" }}>
      <Navigation />
      <PageHero title="Compliance" subtitle="Every transformer and substation we manufacture, refurbish, or install meets the exacting standards of South African and international specifications." label="Standards" image={IMGS.compliance} />

      {/* Standards grid */}
      <Section>
        <div style={{ marginBottom: "56px" }}>
          <SectionLabel>Certifications</SectionLabel>
          <SectionTitle>Built to Every <span style={{ color: T.amber }}>Standard</span></SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "2px", background: T.borderSub }}>
          {STANDARDS.map((s, i) => <StandardCard key={s.code} {...s} index={i} />)}
        </div>
      </Section>

      <Divider label="Local Content & Transformation" />

      {/* Local content */}
      <Section bg={T.bgCard}>
        <div style={{ marginBottom: "56px", textAlign: "center" }}>
          <SectionLabel align="center">SA Commitment</SectionLabel>
          <SectionTitle>Local Content & <span style={{ color: T.amber }}>Transformation</span></SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "2px", background: T.borderSub }}>
          {LOCAL_CONTENT.map((item, i) => (
            <motion.div key={item.label}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ background: T.bg, padding: "36px 28px", position: "relative" }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${T.amber}, transparent)` }} />
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(36px, 4vw, 52px)", fontWeight: 900, color: T.white, lineHeight: 1, letterSpacing: "-2px", marginBottom: "8px" }}>
                <span style={{ color: T.amber }}>{item.value}</span>
              </div>
              <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "16px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: T.white, marginBottom: "10px" }}>{item.label}</div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", lineHeight: 1.7, color: T.dim, fontWeight: 300 }}>{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Divider label="Testing Protocol" />

      {/* Testing */}
      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "64px", alignItems: "center" }}>
          <div>
            <SectionLabel>Quality Assurance</SectionLabel>
            <SectionTitle>Factory Acceptance <span style={{ color: T.amber }}>Testing</span></SectionTitle>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: 1.85, color: T.dim, fontWeight: 300, marginBottom: "28px" }}>
              Every unit leaving our facility undergoes a comprehensive factory acceptance test protocol. Full traceability documentation is provided with each delivery.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "36px" }}>
              {["Routine electrical testing to IEC/SANS","Insulation resistance & tan-delta","Turns ratio & vector group verification","Temperature rise testing","Impulse testing (where applicable)","Thermal imaging of all connections","Protection relay functional testing","Complete test reports supplied"].map(item => (
                <div key={item} style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                  <div style={{ width: "4px", height: "4px", background: T.amber, flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "13.5px", color: T.dim, fontWeight: 300 }}>{item}</span>
                </div>
              ))}
            </div>
            <CTAButton href="/contact">Request Test Specs</CTAButton>
          </div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ position: "relative", aspectRatio: "4/3" }}
          >
            <img src={IMGS.hvolt} alt="Testing" style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4) saturate(0.4)" }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${T.amber}10 0%, transparent 55%)` }} />
            <div style={{ position: "absolute", top: "-10px", right: "-10px", width: "52px", height: "52px", borderTop: `2px solid ${T.amber}`, borderRight: `2px solid ${T.amber}` }} />
            <div style={{ position: "absolute", bottom: "-10px", left: "-10px", width: "52px", height: "52px", borderBottom: `2px solid ${T.blue}`, borderLeft: `2px solid ${T.blue}` }} />
          </motion.div>
        </div>
      </Section>

      <Footer />
    </div>
  )
}
