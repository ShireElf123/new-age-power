"use client"
import { useState } from "react"
import { motion } from "framer-motion"
import { Navigation, Footer, PageHero, Section, SectionLabel, SectionTitle, Divider, Noise } from "@/components/shared"
import { T, IMGS, COMPANY, PARTNERS } from "@/lib/design-system"

function ContactForm() {
  const [form, setForm] = useState({ name:"", company:"", email:"", phone:"", service:"", message:"" })
  const [sent, setSent] = useState(false)
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setForm(f => ({ ...f, [k]: e.target.value }))

  const inputStyle: React.CSSProperties = {
    width: "100%", background: T.bgCard,
    border: `1px solid ${T.borderSub}`,
    padding: "14px 18px",
    fontFamily: "'Inter', sans-serif", fontWeight: 300,
    fontSize: "14px", color: T.white,
    outline: "none",
    transition: "border-color 0.2s",
  }
  const labelStyle: React.CSSProperties = {
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "9px", letterSpacing: "2.5px",
    color: T.steel, textTransform: "uppercase",
    display: "block", marginBottom: "8px",
  }

  if (sent) return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      style={{ padding: "64px 48px", textAlign: "center", border: `1px solid ${T.border}`, background: T.amberDim }}
    >
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "28px", color: T.amber, marginBottom: "16px" }}>✓</div>
      <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "28px", fontWeight: 800, textTransform: "uppercase", color: T.white, marginBottom: "12px" }}>Enquiry Sent</h3>
      <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "14px", color: T.dim }}>We'll respond with a full specification and competitive quote within 24 hours.</p>
    </motion.div>
  )

  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true) }} style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div>
          <label style={labelStyle}>Full Name *</label>
          <input required value={form.name} onChange={set("name")} placeholder="Gift Moya" style={inputStyle}
            onFocus={(e) => { e.currentTarget.style.borderColor = T.amber }}
            onBlur={(e) => { e.currentTarget.style.borderColor = T.borderSub }}
          />
        </div>
        <div>
          <label style={labelStyle}>Company</label>
          <input value={form.company} onChange={set("company")} placeholder="Eskom / City Power / etc." style={inputStyle}
            onFocus={(e) => { e.currentTarget.style.borderColor = T.amber }}
            onBlur={(e) => { e.currentTarget.style.borderColor = T.borderSub }}
          />
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
        <div>
          <label style={labelStyle}>Email *</label>
          <input required type="email" value={form.email} onChange={set("email")} placeholder="name@company.co.za" style={inputStyle}
            onFocus={(e) => { e.currentTarget.style.borderColor = T.amber }}
            onBlur={(e) => { e.currentTarget.style.borderColor = T.borderSub }}
          />
        </div>
        <div>
          <label style={labelStyle}>Phone</label>
          <input value={form.phone} onChange={set("phone")} placeholder="069 689 9632" style={inputStyle}
            onFocus={(e) => { e.currentTarget.style.borderColor = T.amber }}
            onBlur={(e) => { e.currentTarget.style.borderColor = T.borderSub }}
          />
        </div>
      </div>
      <div>
        <label style={labelStyle}>Service Required</label>
        <select value={form.service} onChange={set("service")} style={{ ...inputStyle, cursor: "pointer" }}
          onFocus={(e) => { e.currentTarget.style.borderColor = T.amber }}
          onBlur={(e) => { e.currentTarget.style.borderColor = T.borderSub }}
        >
          <option value="">Select a service...</option>
          <option>New Build — Transformer</option>
          <option>New Build — Miniature Substation</option>
          <option>Refurbishment</option>
          <option>RMU / Ring Main Unit</option>
          <option>Testing & Inspection</option>
          <option>Turnkey Installation</option>
          <option>Maintenance Contract</option>
          <option>Other / General Enquiry</option>
        </select>
      </div>
      <div>
        <label style={labelStyle}>Message / Specifications</label>
        <textarea required value={form.message} onChange={set("message")} rows={5}
          placeholder="Describe your requirement, MVA rating, voltage class, delivery location, timeline..."
          style={{ ...inputStyle, resize: "vertical" as const }}
          onFocus={(e) => { e.currentTarget.style.borderColor = T.amber }}
          onBlur={(e) => { e.currentTarget.style.borderColor = T.borderSub }}
        />
      </div>
      <button type="submit" data-hover style={{
        background: T.amber, color: T.bg,
        padding: "16px 44px", border: "none", cursor: "pointer",
        fontSize: "11px", letterSpacing: "3px",
        textTransform: "uppercase" as const, fontWeight: 700,
        fontFamily: "'JetBrains Mono', monospace",
        alignSelf: "flex-start",
        transition: "background 0.2s",
      }}
        onMouseEnter={(e) => { e.currentTarget.style.background = T.amberHot }}
        onMouseLeave={(e) => { e.currentTarget.style.background = T.amber }}
      >Send Enquiry →</button>
    </form>
  )
}

export default function ContactPage() {
  return (
    <div style={{ background: T.bg, color: T.white, minHeight: "100vh", cursor: "none" }}>
      <Navigation />
      <PageHero title="Contact Us" subtitle="Get in touch for a quote, technical consultation, or general enquiry. We respond to all enquiries within 24 hours." label="Get in Touch" image={IMGS.boksburg} />

      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "72px", alignItems: "start" }}>
          {/* Form */}
          <div>
            <SectionLabel>Send an Enquiry</SectionLabel>
            <SectionTitle>Request a <span style={{ color: T.amber }}>Quote</span></SectionTitle>
            <ContactForm />
          </div>

          {/* Contact details */}
          <div>
            <SectionLabel>Direct Contact</SectionLabel>
            <h3 style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "28px", fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.5px", color: T.white, marginBottom: "32px" }}>
              Get in Touch<br /><span style={{ color: T.amber }}>Directly</span>
            </h3>

            <div style={{ display: "flex", flexDirection: "column", gap: "2px", marginBottom: "32px" }}>
              {[
                { label:"Email",    val: COMPANY.email,    href: `mailto:${COMPANY.email}` },
                { label:"Phone",    val: COMPANY.phone,    href: `tel:${COMPANY.phone}` },
                { label:"Location", val: COMPANY.location, href: "#" },
                { label:"Founder",  val: COMPANY.founder,  href: "#" },
                { label:"Backed by",val: COMPANY.underwrittenBy, href: "#" },
              ].map(({ label, val, href }) => (
                <a key={label} href={href} style={{ display: "flex", flexDirection: "column", padding: "16px 20px", background: T.bgCard, border: `1px solid ${T.borderSub}`, textDecoration: "none", transition: "border-color 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = T.border }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = T.borderSub }}
                >
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2px", color: T.amber, textTransform: "uppercase" }}>{label}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "14px", fontWeight: 300, color: T.white, marginTop: "4px" }}>{val}</span>
                </a>
              ))}
            </div>

            {/* WhatsApp */}
            <a href={`https://wa.me/27${COMPANY.phone.replace(/\s/g,"").replace(/^0/,"")}`} data-hover style={{
              display: "flex", alignItems: "center", gap: "12px",
              padding: "16px 20px",
              background: "rgba(37,211,102,0.08)",
              border: "1px solid rgba(37,211,102,0.2)",
              textDecoration: "none",
              transition: "border-color 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = "rgba(37,211,102,0.5)" }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = "rgba(37,211,102,0.2)" }}
            >
              <div style={{ width: "32px", height: "32px", background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "16px", flexShrink: 0 }}>💬</div>
              <div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2px", color: "#25D366", textTransform: "uppercase" }}>WhatsApp</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 300, color: T.dim, marginTop: "2px" }}>Chat directly on WhatsApp</div>
              </div>
            </a>
          </div>
        </div>
      </Section>

      <Footer />
    </div>
  )
}
