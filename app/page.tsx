"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform } from "framer-motion"
import Link from "next/link"
import {
  Navigation, Footer, Marquee, Noise, Section,
  SectionLabel, SectionTitle, CTAButton, Divider, useInView,
} from "@/components/shared"
import { T, IMGS, COMPANY, PARTNERS } from "@/lib/design-system"

// ─── COUNT-UP ─────────────────────────────────────────────────────────────────
function useCountUp(target: number, duration = 2200, start = false) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!start) return
    let t0: number | null = null
    const step = (ts: number) => {
      if (!t0) t0 = ts
      const p = Math.min((ts - t0) / duration, 1)
      setCount(Math.floor((1 - Math.pow(1 - p, 4)) * target))
      if (p < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [target, duration, start])
  return count
}

// ─── HERO IMAGE — isolated so imgLoaded state doesn't bleed up ────────────────
function HeroImage() {
  const [loaded, setLoaded] = useState(false)
  return (
    <img src={IMGS.hero} alt="" onLoad={() => setLoaded(true)} style={{
      position: "absolute", inset: 0,
      width: "100%", height: "100%", objectFit: "cover",
      filter: "brightness(0.25) saturate(0.4)",
      opacity: loaded ? 1 : 0,
      transition: "opacity 1.4s ease",
      willChange: "opacity",
    }} />
  )
}

// ─── STAT ─────────────────────────────────────────────────────────────────────
function Stat({ value, suffix, label, sublabel, trigger, index }: {
  value: number; suffix: string; label: string; sublabel: string; trigger: boolean; index: number
}) {
  const count = useCountUp(value, 2200, trigger)
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={trigger ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.12 }}
      style={{ padding: "40px 28px 32px", position: "relative" }}
    >
      <div style={{ position: "absolute", top: 0, left: 28, width: "32px", height: "2px", background: T.amber }} />
      <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(48px, 6vw, 72px)", fontWeight: 900, color: T.white, lineHeight: 1, letterSpacing: "-3px" }}>
        {count}<span style={{ color: T.amber, fontSize: "0.45em", letterSpacing: 0, marginLeft: "3px" }}>{suffix}</span>
      </div>
      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: T.dim, marginTop: "10px" }}>{label}</div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: T.steel, letterSpacing: "2px", textTransform: "uppercase", marginTop: "4px" }}>{sublabel}</div>
    </motion.div>
  )
}

// ─── SERVICE CARD ─────────────────────────────────────────────────────────────
const SERVICES = [
  { num:"01", title:"New Builds",     spec:"10 kVA – 40 MVA", featured:true,  img:IMGS.mfg,
    desc:"Custom transformers and miniature substations manufactured to SANS, IEC, and ANSI standards. Complete FAT documentation and delivery nationwide." },
  { num:"02", title:"Refurbishment",  spec:"16 – 40 MVA",     featured:false, img:IMGS.hvolt,
    desc:"Full overhaul: rewind, oil purification, protection relay upgrades, and load testing to OEM specification with warranty." },
  { num:"03", title:"RMU & Minisubs", spec:"Up to 1000 A",    featured:false, img:IMGS.cable,
    desc:"Compact weatherproof ring main units and miniature substations. SCADA-ready for urban distribution and industrial sites." },
  { num:"04", title:"Testing & CAD",  spec:"SANS 780",         featured:false, img:IMGS.grid,
    desc:"Full electrical test suite, thermal imaging, relay functional testing, and 3D CAD modelling for bespoke installations." },
]

function ServiceCard({ num, title, spec, desc, img, index, featured }: typeof SERVICES[0] & { index: number }) {
  const [hov, setHov] = useState(false)
  const { ref, inView } = useInView()
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-hover
      style={{
        position: "relative", overflow: "hidden",
        background: T.bgCard,
        border: `1px solid ${hov ? T.border : T.borderSub}`,
        transition: "border-color 0.3s",
        gridColumn: featured ? "span 2" : "span 1",
        display: "flex", flexDirection: featured ? "row" : "column",
        minHeight: featured ? "300px" : "auto",
      }}
    >
      <div style={{ position: "relative", overflow: "hidden", height: featured ? "auto" : "160px", flex: featured ? "0 0 50%" : "none" }}>
        <img src={img} alt={title} style={{
          width: "100%", height: "100%", objectFit: "cover",
          filter: hov ? "brightness(0.65) saturate(0.6)" : "brightness(0.38) saturate(0.35)",
          transform: hov ? "scale(1.04)" : "scale(1)",
          transition: "filter 0.65s ease, transform 0.65s ease",
        }} />
        <div style={{ position: "absolute", inset: 0, background: featured ? `linear-gradient(to right, transparent 70%, ${T.bgCard} 100%)` : `linear-gradient(to bottom, transparent 40%, ${T.bgCard} 100%)` }} />
        <div style={{ position: "absolute", top: 0, left: 0, width: "3px", height: "40px", background: T.amber, opacity: hov ? 1 : 0.4, transition: "opacity 0.3s" }} />
        <div style={{ position: "absolute", top: "14px", left: "16px", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "2px", color: T.amber, opacity: hov ? 1 : 0.5, transition: "opacity 0.3s" }}>{num}</div>
      </div>
      <div style={{ padding: featured ? "40px 36px" : "20px 22px 28px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: featured ? "28px" : "20px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "1px", color: T.white, marginBottom: "4px" }}>{title}</div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "2px", color: T.amber, marginBottom: "14px" }}>{spec}</div>
        <div style={{ fontSize: featured ? "15px" : "13.5px", lineHeight: 1.7, color: T.dim, fontFamily: "'Inter', sans-serif", fontWeight: 300, maxWidth: featured ? "420px" : "none" }}>{desc}</div>
        {featured && (
          <Link href="/services" data-hover style={{ display: "inline-flex", alignItems: "center", gap: "10px", marginTop: "28px", fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "2.5px", color: T.amber, textTransform: "uppercase", textDecoration: "none", transition: "gap 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.gap = "16px" }}
            onMouseLeave={(e) => { e.currentTarget.style.gap = "10px" }}
          >View All Services <span>→</span></Link>
        )}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: "2px", background: `linear-gradient(90deg, ${T.amber}, ${T.blue})`, transform: hov ? "scaleX(1)" : "scaleX(0)", transformOrigin: "left", transition: "transform 0.4s ease" }} />
    </motion.div>
  )
}

// ─── PARTNER ROW ──────────────────────────────────────────────────────────────
function PartnerRow({ name, index }: { name: string; index: number }) {
  const [hov, setHov] = useState(false)
  const { ref, inView } = useInView()
  const initials = name.split(" ").map(w => w[0]).join("").slice(0,2).toUpperCase()
  return (
    <motion.div ref={ref}
      initial={{ opacity: 0, x: -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.04 }}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
      data-hover
      style={{ display: "flex", alignItems: "center", gap: "18px", padding: "16px 24px", borderBottom: `1px solid ${T.borderSub}`, background: hov ? T.amberDim : "transparent", transition: "background 0.2s", cursor: "default" }}
    >
      <div style={{ width: "34px", height: "34px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", border: `1px solid ${hov ? T.amber : T.borderMid}`, fontFamily: "'Barlow Condensed', sans-serif", fontSize: "12px", fontWeight: 900, letterSpacing: "1px", color: hov ? T.amber : T.steel, transition: "all 0.2s" }}>{initials}</div>
      <div style={{ flex: 1, fontFamily: "'Barlow Condensed', sans-serif", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: hov ? T.white : T.dim, transition: "color 0.2s" }}>{name}</div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: T.amber, letterSpacing: "2px", textTransform: "uppercase", opacity: hov ? 1 : 0, transform: hov ? "translateX(0)" : "translateX(-8px)", transition: "all 0.2s" }}>Partner →</div>
    </motion.div>
  )
}

// ─── HOME PAGE ────────────────────────────────────────────────────────────────
export default function HomePage() {
  const [statsVisible, setStatsVisible] = useState(false)
  const statsRef = useRef<HTMLDivElement>(null)

  const { scrollY } = useScroll()
  const heroBgY      = useTransform(scrollY, [0, 700], [0, 60])
  const heroContentY = useTransform(scrollY, [0, 700], [0, -80])
  const heroOpacity  = useTransform(scrollY, [0, 450], [1, 0])

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true) }, { threshold: 0.2 })
    if (statsRef.current) io.observe(statsRef.current)
    return () => io.disconnect()
  }, [])

  const STATS = [
    { value:40,   suffix:" MVA", label:"Max Build Capacity",  sublabel:"New & Refurb" },
    { value:70,   suffix:"%",    label:"SA Local Content",    sublabel:"Materials & Labour" },
    { value:1000, suffix:"A",    label:"Max Busbar Rating",   sublabel:"Miniature Substations" },
    { value:2024, suffix:"",     label:"Year Established",    sublabel:"Boksburg, Gauteng" },
  ]

  return (
    <div style={{ background: T.bg, color: T.white, minHeight: "100vh", overflowX: "hidden", cursor: "none" }}>
      <Navigation />

      {/* ── HERO ── */}
      <section style={{ position: "relative", height: "100vh", minHeight: "720px", display: "flex", alignItems: "flex-end", overflow: "hidden" }}>
        {/* BG photo — parallaxes independently, never clips */}
        <motion.div style={{ position: "absolute", inset: "-10%", y: heroBgY, willChange: "transform" }}>
          <HeroImage />
        </motion.div>

        {/* Static overlays */}
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to top, ${T.bg} 0%, rgba(7,8,10,0.75) 30%, rgba(7,8,10,0.12) 65%, transparent 100%), linear-gradient(105deg, rgba(7,8,10,0.7) 0%, transparent 55%)` }} />
        <div style={{ position: "absolute", top: "20%", bottom: "20%", left: 0, width: "3px", background: `linear-gradient(to bottom, transparent, ${T.amber}, transparent)`, opacity: 0.55 }} />
        <Noise opacity={0.03} />

        {/* Content — parallaxes + fades */}
        <motion.div style={{ position: "relative", zIndex: 10, padding: "0 64px 96px", maxWidth: "960px", y: heroContentY, opacity: heroOpacity, willChange: "transform, opacity" }}>
          <motion.div initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.5, duration: 0.7 }}
            style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "32px" }}
          >
            <div style={{ width: "48px", height: "1px", background: T.amber }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "3px", color: T.amber, textTransform: "uppercase" }}>
              Johannesburg · Est. 2024 · WAY Enterprise
            </span>
          </motion.div>

          {/* Stagger headline */}
          <div style={{ marginBottom: "28px" }}>
            {[
              { text: "Powering",       color: T.white },
              { text: "South Africa's", color: T.amber },
              { text: "Infrastructure", color: T.white },
            ].map(({ text, color }, i) => (
              <div key={i} style={{ overflow: "hidden", lineHeight: 1 }}>
                <motion.div
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.6 + i * 0.13, duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: "block", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(52px, 10.5vw, 124px)", fontWeight: 900, lineHeight: 0.9, textTransform: "uppercase", letterSpacing: "-2px", color, paddingBottom: "4px" }}
                >{text}</motion.div>
              </div>
            ))}
          </div>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1, duration: 0.8 }}
            style={{ fontSize: "clamp(14px, 1.8vw, 17px)", color: T.dim, maxWidth: "480px", lineHeight: 1.8, fontFamily: "'Inter', sans-serif", fontWeight: 300, marginBottom: "48px" }}
          >
            End-to-end transformer and miniature substation solutions for Eskom, municipalities, and industrial operators. Locally sourced. Fully compliant.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.25, duration: 0.6 }}
            style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}
          >
            <CTAButton href="/contact">Request a Quote</CTAButton>
            <CTAButton href="/services" variant="secondary">Our Services</CTAButton>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8, duration: 1 }}
            style={{ marginTop: "48px", fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2px", color: T.dimLow, textTransform: "uppercase" }}
          >26.1521° S · 28.2293° E · Boksburg, ZA</motion.div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 2.2, duration: 1 }}
          style={{ position: "absolute", right: "48px", bottom: "48px", display: "flex", flexDirection: "column", alignItems: "center", gap: "10px", zIndex: 10 }}
        >
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "3px", color: T.steel, textTransform: "uppercase", writingMode: "vertical-rl" }}>Scroll</span>
          <motion.div animate={{ scaleY: [0, 1, 0] }} transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ width: "1px", height: "52px", background: `linear-gradient(to bottom, ${T.amber}, transparent)`, transformOrigin: "top" }}
          />
        </motion.div>
      </section>

      {/* MARQUEE */}
      <Marquee />

      {/* STATS */}
      <section ref={statsRef} style={{ maxWidth: "1140px", margin: "0 auto", padding: "96px 48px 80px" }}>
        <div style={{ marginBottom: "56px" }}>
          <SectionLabel>By the numbers</SectionLabel>
          <SectionTitle>Built to <span style={{ color: T.amber }}>Spec</span></SectionTitle>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", borderLeft: `1px solid ${T.borderSub}`, borderTop: `1px solid ${T.borderSub}` }}>
          {STATS.map((s, i) => (
            <div key={i} style={{ borderRight: `1px solid ${T.borderSub}`, borderBottom: `1px solid ${T.borderSub}` }}>
              <Stat {...s} trigger={statsVisible} index={i} />
            </div>
          ))}
        </div>
        {/* Photo diptych */}
        <div style={{ marginTop: "64px", display: "grid", gridTemplateColumns: "3fr 2fr", gap: "8px", height: "280px" }}>
          {[
            { src:IMGS.city,  accent:T.amber, label:"National Distribution", sub:"Nationwide Delivery" },
            { src:IMGS.lines, accent:T.blue,  label:"Grid Infrastructure",   sub:"Eskom · City Power" },
          ].map(({ src, accent, label, sub }) => (
            <div key={label} style={{ position: "relative", overflow: "hidden" }}>
              <img src={src} alt={label} style={{ width: "100%", height: "100%", objectFit: "cover", filter: "brightness(0.4) saturate(0.35)" }} />
              <div style={{ position: "absolute", inset: 0, background: `linear-gradient(135deg, ${accent}18 0%, transparent 55%)` }} />
              <div style={{ position: "absolute", bottom: "18px", left: "20px" }}>
                <div style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "15px", fontWeight: 700, textTransform: "uppercase", letterSpacing: "1px", color: T.white }}>{label}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2px", color: accent, textTransform: "uppercase", marginTop: "2px" }}>{sub}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Divider label="Core Capabilities" />

      {/* SERVICES PREVIEW */}
      <section style={{ padding: "80px 48px", maxWidth: "1140px", margin: "0 auto" }}>
        <div style={{ marginBottom: "52px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
          <div>
            <SectionLabel>What We Deliver</SectionLabel>
            <SectionTitle>Our <span style={{ color: T.amber }}>Services</span></SectionTitle>
          </div>
          <Link href="/services" data-hover style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", letterSpacing: "2px", color: T.dim, textTransform: "uppercase", textDecoration: "none", transition: "color 0.2s" }}
            onMouseEnter={(e) => { e.currentTarget.style.color = T.amber }}
            onMouseLeave={(e) => { e.currentTarget.style.color = T.dim }}
          >View All Services →</Link>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "10px" }}>
          {SERVICES.map((s, i) => <ServiceCard key={i} {...s} index={i} />)}
        </div>
      </section>

      <Divider label="Outsource Network" />

      {/* PARTNERS PREVIEW */}
      <section style={{ padding: "80px 48px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMGS.mfg})`, backgroundSize: "cover", backgroundPosition: "center", filter: "brightness(0.04) saturate(0)" }} />
        <Noise opacity={0.04} />
        <div style={{ maxWidth: "1140px", margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{ marginBottom: "52px", display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
            <div>
              <SectionLabel>Outsource Network</SectionLabel>
              <SectionTitle>Outsource <span style={{ color: T.amber }}>Specialists</span></SectionTitle>
            </div>
            <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "14px", lineHeight: 1.8, color: T.dim, maxWidth: "360px" }}>
              When specialised procurement demands it, we tap SA's leading transformer network — one point of contact, full ecosystem behind it.
            </p>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
            <div style={{ border: `1px solid ${T.borderSub}` }}>
              {PARTNERS.slice(0,7).map((name, i) => <PartnerRow key={name} name={name} index={i} />)}
            </div>
            <div style={{ border: `1px solid ${T.borderSub}` }}>
              {PARTNERS.slice(7).map((name, i) => <PartnerRow key={name} name={name} index={i+7} />)}
            </div>
          </div>
          <div style={{ marginTop: "32px", padding: "20px 28px", border: `1px solid ${T.border}`, background: T.amberDim, display: "flex", alignItems: "center", gap: "20px" }}>
            <div style={{ width: "2px", height: "44px", background: T.amber, flexShrink: 0 }} />
            <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "13.5px", lineHeight: 1.7, color: T.dim }}>
              <strong style={{ color: T.white, fontWeight: 500 }}>{COMPANY.slogan}</strong>{" "}
              Our outsource network gives clients access to SA's full transformer ecosystem through a single point of contact.
            </p>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ position: "relative", overflow: "hidden", padding: "120px 48px" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: `url(${IMGS.city})`, backgroundSize: "cover", backgroundPosition: "center top", filter: "brightness(0.12) saturate(0.3)" }} />
        <div style={{ position: "absolute", inset: 0, background: `linear-gradient(to bottom, ${T.bg} 0%, transparent 20%, transparent 80%, ${T.bg} 100%)` }} />
        <Noise opacity={0.04} />
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          style={{ position: "relative", zIndex: 2, maxWidth: "760px", margin: "0 auto", textAlign: "center" }}
        >
          <SectionLabel align="center">Ready to Power Your Project?</SectionLabel>
          <h2 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "clamp(44px, 7.5vw, 88px)", fontWeight: 900, textTransform: "uppercase", lineHeight: 0.9, letterSpacing: "-2px", marginBottom: "24px", marginTop: "16px" }}>
            If we don't have it,<br /><span style={{ color: T.amber }}>we'll get it for you</span><br />at the best price.
          </h2>
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "15px", lineHeight: 1.75, color: T.dim, marginBottom: "48px" }}>
            Johannesburg-based. Nationally deployed. Locally committed.
          </p>
          <div style={{ display: "flex", gap: "14px", justifyContent: "center", flexWrap: "wrap" }}>
            <CTAButton href="/contact">Send an Enquiry</CTAButton>
            <CTAButton href="/about" variant="secondary">About Us</CTAButton>
          </div>
        </motion.div>
      </section>

      <Footer />
    </div>
  )
}
