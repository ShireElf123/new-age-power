"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Navigation, Footer, PageHero, Section, SectionLabel, SectionTitle, CTAButton, Divider, Noise, useInView } from "@/components/shared"
import { T, IMGS, COMPANY } from "@/lib/design-system"

function ValueCard({ icon, title, description, index }: { icon: string; title: string; description: string; index: number }) {
  const { ref, inView } = useInView()
  const [hov, setHov] = useState(false)
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
      style={{ background: T.bgCard, border: `1px solid ${hov ? T.border : T.borderSub}`, padding: "36px 28px", position: "relative", overflow: "hidden", transition: "border-color 0.3s, transform 0.3s", transform: hov ? "translateY(-4px)" : "translateY(0)" }}
    >
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${T.amber}, transparent)` }} />
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "22px", marginBottom: "20px" }}>{icon}</div>
      <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "22px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: T.white, marginBottom: "12px" }}>{title}</h3>
      <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", lineHeight: 1.7, color: T.dim, fontWeight: 300 }}>{description}</p>
    </motion.div>
  )
}

export default function AboutPage() {
  const VALUES = [
    { icon: "⚡", title: "End-to-End Delivery", description: "From CAD/3D design to factory testing, transport, installation and commissioning — we handle the entire process." },
    { icon: "🔧", title: "Technical Excellence", description: "Specialist capability for 16–40 MVA units with full testing and warranty. Quality that meets international standards." },
    { icon: "🇿🇦", title: "Local Content",       description: "70% local content roadmap and B-BBEE alignment to support government and municipal procurement requirements." },
    { icon: "💰", title: "Competitive Pricing", description: "If we don't have it we will get it for you at the best price. Our sourcing promise to every client." },
  ]

  return (
    <div style={{ background: T.bg, color: T.white, minHeight: "100vh", cursor: "none" }}>
      <Navigation />
      <PageHero title="About Us" subtitle="Johannesburg-based power solutions company delivering end-to-end transformer and miniature substation solutions." label="Our Story" image={IMGS.team} />

      {/* Founder */}
      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(400px, 1fr))", gap: "72px", alignItems: "center" }}>
          <div>
            <SectionLabel>Leadership</SectionLabel>
            <SectionTitle>Founded by<br /><span style={{ color: T.amber }}>Gift Sandile Moya</span></SectionTitle>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: 1.85, color: T.dim, fontWeight: 300, marginBottom: "20px" }}>
              New Age Power was founded with a singular vision: to become South Africa&apos;s leading provider of locally-manufactured, high-quality power distribution equipment. Under the leadership of Gift Sandile Moya, the company has grown to serve utilities, municipalities, and industrial clients nationwide.
            </p>
            <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", lineHeight: 1.85, color: T.dim, fontWeight: 300, marginBottom: "32px" }}>
              Underwritten by WAY Enterprise, New Age Power combines modern manufacturing capabilities with first-class refurbishment services and turnkey installation to meet the exacting standards of Eskom, City Power, and South African government procurement.
            </p>
            <div style={{ padding: "18px 22px", borderLeft: `3px solid ${T.amber}`, background: T.amberDim }}>
              <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "18px", fontWeight: 600, fontStyle: "italic", color: T.white }}>
                &ldquo;{COMPANY.slogan}&rdquo;
              </p>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2px", color: T.amber, textTransform: "uppercase", marginTop: "8px" }}>
                — {COMPANY.founder}, Founder & Director
              </div>
            </div>
          </div>

          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}
            style={{ position: "relative", aspectRatio: "4/3" }}
          >
            <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMGS.engineering})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.5) saturate(0.4)" }} />
            <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${T.amber}10 0%, transparent 55%)` }} />
            <div style={{ position: "absolute", top: "-10px", left: "-10px", width: "56px", height: "56px", borderTop: `2px solid ${T.amber}`, borderLeft: `2px solid ${T.amber}` }} />
            <div style={{ position: "absolute", bottom: "-10px", right: "-10px", width: "56px", height: "56px", borderBottom: `2px solid ${T.blue}`, borderRight: `2px solid ${T.blue}` }} />
          </motion.div>
        </div>
      </Section>

      <Divider label="Our Purpose" />

      {/* Vision / Mission / Purpose */}
      <Section bg={T.bgCard}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <SectionLabel align="center">Our Foundation</SectionLabel>
          <SectionTitle>Vision, Mission <span style={{ color: T.amber }}>&amp; Purpose</span></SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2px", background: T.borderSub }}>
          {[
            { key: "Vision",  accent: T.amber, text: COMPANY.vision },
            { key: "Mission", accent: T.blue,  text: COMPANY.mission },
            { key: "Purpose", accent: T.steel, text: COMPANY.purpose },
          ].map(({ key, accent, text }, i) => (
            <motion.div key={key}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              style={{ background: T.bg, padding: "48px 32px", position: "relative" }}
            >
              <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "2px", background: accent }} />
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "3px", textTransform: "uppercase", color: accent, marginBottom: "20px" }}>{key}</div>
              <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "14.5px", lineHeight: 1.8, color: T.dim, fontWeight: 300 }}>{text}</p>
            </motion.div>
          ))}
        </div>
      </Section>

      <Divider label="What Sets Us Apart" />

      {/* Values */}
      <Section>
        <div style={{ textAlign: "center", marginBottom: "56px" }}>
          <SectionLabel align="center">Value Propositions</SectionLabel>
          <SectionTitle>Why Choose <span style={{ color: T.amber }}>New Age Power</span></SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "10px" }}>
          {VALUES.map((v, i) => <ValueCard key={v.title} {...v} index={i} />)}
        </div>
      </Section>

      {/* CTA */}
      <Section bg={T.bgCard}>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ position: "relative", padding: "72px 60px", background: T.bg, border: `1px solid ${T.borderSub}`, textAlign: "center", overflow: "hidden" }}
        >
          <Noise opacity={0.04} />
          <SectionLabel align="center">Next Steps</SectionLabel>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(32px, 4vw, 52px)", fontWeight: 900, textTransform: "uppercase", letterSpacing: "-1px", color: T.white, marginBottom: "16px", position: "relative", zIndex: 2 }}>
            Ready to Power Your Next Project?
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", color: T.dim, fontWeight: 300, marginBottom: "36px", position: "relative", zIndex: 2 }}>
            Contact us today for a consultation and competitive quote.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", position: "relative", zIndex: 2 }}>
            <CTAButton href="/contact">Get in Touch</CTAButton>
            <CTAButton href="/services" variant="secondary">Our Services</CTAButton>
          </div>
        </motion.div>
      </Section>

      <Footer />
    </div>
  )
}
