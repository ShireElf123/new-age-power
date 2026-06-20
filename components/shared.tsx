"use client"

import { useState, useEffect, useRef } from "react"
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from "framer-motion"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { T, COMPANY, NAV_LINKS, PARTNERS } from "@/lib/design-system"

// ─── NOISE ────────────────────────────────────────────────────────────────────
export function Noise({ opacity = 0.025 }: { opacity?: number }) {
  return (
    <div style={{
      position: "absolute", inset: 0, pointerEvents: "none", zIndex: 1,
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
      opacity, mixBlendMode: "overlay" as const,
    }} />
  )
}

// ─── CURSOR — zero re-renders, direct DOM mutation ────────────────────────────
export function Cursor() {
  const ringRef = useRef<HTMLDivElement>(null)
  const dotRef  = useRef<HTMLDivElement>(null)
  const rafRef  = useRef<number>(0)
  const mouse   = useRef({ x: -200, y: -200 })
  const ring    = useRef({ x: -200, y: -200 })

  useEffect(() => {
    const lerp = (a: number, b: number, t: number) => a + (b - a) * t
    const onMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY } }
    const onOver = (e: MouseEvent) => {
      const isHover = !!(e.target as Element).closest("a, button, [data-hover]")
      if (!ringRef.current) return
      ringRef.current.style.width  = isHover ? "40px" : "28px"
      ringRef.current.style.height = isHover ? "40px" : "28px"
      ringRef.current.style.borderColor = isHover ? T.amber : "rgba(237,233,227,0.5)"
    }
    const onDown = () => { if (dotRef.current) dotRef.current.style.transform = "translate(-50%,-50%) scale(0.5)" }
    const onUp   = () => { if (dotRef.current) dotRef.current.style.transform = "translate(-50%,-50%) scale(1)" }

    const tick = () => {
      ring.current.x = lerp(ring.current.x, mouse.current.x, 0.12)
      ring.current.y = lerp(ring.current.y, mouse.current.y, 0.12)
      if (ringRef.current) {
        const w = parseFloat(ringRef.current.style.width) || 28
        const h = parseFloat(ringRef.current.style.height) || 28
        ringRef.current.style.left = `${ring.current.x - w / 2}px`
        ringRef.current.style.top  = `${ring.current.y - h / 2}px`
      }
      if (dotRef.current) {
        dotRef.current.style.left = `${mouse.current.x}px`
        dotRef.current.style.top  = `${mouse.current.y}px`
      }
      rafRef.current = requestAnimationFrame(tick)
    }
    rafRef.current = requestAnimationFrame(tick)

    window.addEventListener("mousemove", onMove, { passive: true })
    window.addEventListener("mouseover", onOver, { passive: true })
    window.addEventListener("mousedown", onDown, { passive: true })
    window.addEventListener("mouseup",   onUp,   { passive: true })
    return () => {
      cancelAnimationFrame(rafRef.current)
      window.removeEventListener("mousemove", onMove)
      window.removeEventListener("mouseover", onOver)
      window.removeEventListener("mousedown", onDown)
      window.removeEventListener("mouseup",   onUp)
    }
  }, [])

  return (
    <>
      <div ref={ringRef} style={{
        position: "fixed", zIndex: 9999, pointerEvents: "none",
        width: "28px", height: "28px", borderRadius: "50%",
        border: "1px solid rgba(237,233,227,0.5)",
        transition: "width 0.2s ease, height 0.2s ease, border-color 0.2s ease",
        mixBlendMode: "difference" as const,
      }} />
      <div ref={dotRef} style={{
        position: "fixed", zIndex: 9999, pointerEvents: "none",
        width: "4px", height: "4px", borderRadius: "50%",
        background: T.amber,
        transform: "translate(-50%, -50%)",
        transition: "transform 0.15s ease",
      }} />
    </>
  )
}

// ─── SCROLL PROGRESS ─────────────────────────────────────────────────────────
export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })
  return (
    <motion.div style={{
      position: "fixed", top: 0, left: 0, right: 0, height: "2px",
      background: T.amber, transformOrigin: "0%", scaleX, zIndex: 9998,
    }} />
  )
}

// ─── MARQUEE — GPU-composited, scroll-proof ───────────────────────────────────
const MARQUEE_ITEMS = [
  "New Builds 10 kVA–40 MVA","Eskom Compliant","70% Local Content",
  "B-BBEE Certified","RMU & Minisub Specialists","SANS 780 Tested",
  "Refurbishment Experts","Turnkey Installation",
]
export function Marquee() {
  const all = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div style={{
      overflow: "hidden", background: T.amber, padding: "11px 0",
      isolation: "isolate", position: "relative", zIndex: 10,
    }}>
      <div style={{
        display: "flex", width: "max-content",
        willChange: "transform",
        animation: "nap-ticker 32s linear infinite",
      }}>
        {all.map((item, i) => (
          <span key={i} style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "10px", fontWeight: 700,
            letterSpacing: "3px", color: T.bg,
            textTransform: "uppercase", paddingRight: "60px", whiteSpace: "nowrap",
          }}>◆ {item}</span>
        ))}
      </div>
    </div>
  )
}

// ─── SECTION LABEL ────────────────────────────────────────────────────────────
export function SectionLabel({ children, align = "left" }: { children: React.ReactNode; align?: "left" | "center" }) {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: "12px",
      justifyContent: align === "center" ? "center" : "flex-start",
      marginBottom: "16px",
    }}>
      {align !== "center" && <div style={{ width: "32px", height: "1px", background: T.amber }} />}
      <span style={{
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: "9px", letterSpacing: "3.5px",
        color: T.amber, textTransform: "uppercase" as const,
      }}>{children}</span>
      {align === "center" && <div style={{ width: "32px", height: "1px", background: T.amber }} />}
    </div>
  )
}

// ─── SECTION TITLE ────────────────────────────────────────────────────────────
export function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 style={{
      fontFamily: "'Barlow Condensed', sans-serif",
      fontSize: "clamp(36px, 5.5vw, 68px)",
      fontWeight: 900, textTransform: "uppercase" as const,
      lineHeight: 0.9, letterSpacing: "-1.5px",
      color: T.white, marginBottom: "28px",
    }}>{children}</h2>
  )
}

// ─── SECTION WRAPPER ─────────────────────────────────────────────────────────
export function Section({ children, bg, style }: { children: React.ReactNode; bg?: string; style?: React.CSSProperties }) {
  return (
    <section style={{
      padding: "96px 48px",
      background: bg || T.bg,
      position: "relative",
      ...style,
    }}>
      <div style={{ maxWidth: "1140px", margin: "0 auto" }}>
        {children}
      </div>
    </section>
  )
}

// ─── CTA BUTTON ──────────────────────────────────────────────────────────────
export function CTAButton({
  href, children, variant = "primary",
}: { href: string; children: React.ReactNode; variant?: "primary" | "secondary" }) {
  const isPrimary = variant === "primary"
  return (
    <Link href={href} data-hover style={{
      display: "inline-block",
      background: isPrimary ? T.amber : "transparent",
      color: isPrimary ? T.bg : T.white,
      padding: "16px 44px", textDecoration: "none",
      fontSize: "11px", letterSpacing: "3px",
      textTransform: "uppercase" as const, fontWeight: 700,
      fontFamily: "'JetBrains Mono', monospace",
      border: isPrimary ? "none" : `1px solid ${T.borderMid}`,
      transition: "all 0.2s",
    }}
      onMouseEnter={(e) => {
        if (isPrimary) e.currentTarget.style.background = T.amberHot
        else { e.currentTarget.style.borderColor = T.amber; e.currentTarget.style.color = T.amber }
      }}
      onMouseLeave={(e) => {
        if (isPrimary) e.currentTarget.style.background = T.amber
        else { e.currentTarget.style.borderColor = T.borderMid; e.currentTarget.style.color = T.white }
      }}
    >{children}</Link>
  )
}

// ─── PAGE HERO ────────────────────────────────────────────────────────────────
export function PageHero({ title, subtitle, label, image }: {
  title: string; subtitle: string; label: string; image: string
}) {
  return (
    <section style={{
      position: "relative", height: "52vh", minHeight: "420px",
      display: "flex", alignItems: "flex-end",
      overflow: "hidden", marginTop: "64px",
    }}>
      <div style={{ position: "absolute", inset: 0 }}>
        <img src={image} alt={title} style={{
          width: "100%", height: "100%", objectFit: "cover",
          filter: "brightness(0.22) saturate(0.4)",
        }} />
      </div>
      <div style={{
        position: "absolute", inset: 0,
        background: `linear-gradient(to top, ${T.bg} 0%, rgba(7,8,10,0.6) 40%, transparent 100%), linear-gradient(105deg, rgba(7,8,10,0.65) 0%, transparent 55%)`,
      }} />
      <div style={{ position: "absolute", top: "20%", bottom: "20%", left: 0, width: "3px", background: `linear-gradient(to bottom, transparent, ${T.amber}, transparent)`, opacity: 0.5 }} />
      <Noise opacity={0.03} />

      <motion.div
        initial={{ opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        style={{ position: "relative", zIndex: 10, padding: "0 64px 60px", maxWidth: "900px" }}
      >
        <SectionLabel>{label}</SectionLabel>
        <h1 style={{
          fontFamily: "'Barlow Condensed', sans-serif",
          fontSize: "clamp(48px, 8vw, 96px)",
          fontWeight: 900, textTransform: "uppercase" as const,
          lineHeight: 0.88, letterSpacing: "-2px",
          color: T.white, marginBottom: "20px", marginTop: "8px",
        }}>
          {title.split(" ").map((word, i, arr) =>
            i === arr.length - 1
              ? <span key={i} style={{ color: T.amber }}>{word}</span>
              : <span key={i}>{word} </span>
          )}
        </h1>
        <p style={{
          fontFamily: "'Inter', sans-serif", fontWeight: 300,
          fontSize: "clamp(14px, 1.6vw, 16px)", color: T.dim,
          maxWidth: "520px", lineHeight: 1.75,
        }}>{subtitle}</p>
      </motion.div>
    </section>
  )
}

// ─── DIVIDER ──────────────────────────────────────────────────────────────────
export function Divider({ label }: { label?: string }) {
  return (
    <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "0 48px", display: "flex", alignItems: "center", gap: "20px" }}>
      <div style={{ flex: 1, height: "1px", background: T.borderSub }} />
      {label && <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "3px", color: T.steel, textTransform: "uppercase" as const }}>{label}</span>}
      <div style={{ flex: 1, height: "1px", background: T.borderSub }} />
    </div>
  )
}

// ─── useInView HOOK ───────────────────────────────────────────────────────────
export function useInView(threshold = 0.2) {
  const ref = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true) }, { threshold })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [threshold])
  return { ref, inView }
}

// ─── NAVIGATION ──────────────────────────────────────────────────────────────
export function Navigation() {
  const [scrolled, setScrolled]     = useState(false)
  const [menuOpen, setMenuOpen]     = useState(false)
  const [partnerOpen, setPartnerOpen] = useState(false)
  const pathname = usePathname()
  const partnerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [pathname])

  useEffect(() => {
    if (!partnerOpen) return
    const h = (e: MouseEvent) => { if (partnerRef.current && !partnerRef.current.contains(e.target as Node)) setPartnerOpen(false) }
    document.addEventListener("mousedown", h)
    return () => document.removeEventListener("mousedown", h)
  }, [partnerOpen])

  return (
    <>
      <Cursor />
      <ScrollProgress />

      <motion.nav
        initial={{ y: -64, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.65, delay: 0.1 }}
        style={{
          position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
          height: "64px",
          display: "flex", alignItems: "center", justifyContent: "space-between",
          padding: "0 48px",
          background: scrolled ? "rgba(7,8,10,0.95)" : "rgba(7,8,10,0.6)",
          backdropFilter: "blur(24px)",
          borderBottom: `1px solid ${scrolled ? T.borderSub : "transparent"}`,
          transition: "background 0.35s, border-color 0.35s",
        } as React.CSSProperties}
      >
        {/* Logo */}
        <Link href="/" style={{ textDecoration: "none", display: "flex", alignItems: "center", gap: "14px" }}>
          <div style={{ width: "28px", height: "2px", background: `linear-gradient(90deg, ${T.amber}, ${T.blue})` }} />
          <div>
            <div style={{ fontWeight: 900, fontSize: "15px", letterSpacing: "4px", textTransform: "uppercase", color: T.white }}>
              NEW AGE <span style={{ color: T.amber }}>POWER</span>
            </div>
            <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "8px", letterSpacing: "2px", color: T.steel, textTransform: "uppercase", marginTop: "1px" }}>
              PTY LTD · WAY ENTERPRISE
            </div>
          </div>
        </Link>

        {/* Desktop nav */}
        <div className="desktop-nav" style={{ alignItems: "center", gap: "36px" }}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px", letterSpacing: "2px",
              textTransform: "uppercase", textDecoration: "none",
              color: pathname === link.href ? T.amber : T.dim,
              borderBottom: pathname === link.href ? `1px solid ${T.amber}` : "1px solid transparent",
              paddingBottom: "2px",
              transition: "color 0.2s, border-color 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.color = T.amber }}
              onMouseLeave={(e) => { e.currentTarget.style.color = pathname === link.href ? T.amber : T.dim }}
            >{link.label}</Link>
          ))}

          {/* Partners dropdown */}
          <div ref={partnerRef} style={{ position: "relative" }}>
            <button onClick={() => setPartnerOpen(o => !o)} data-hover style={{
              background: "none", border: "none", cursor: "pointer",
              display: "flex", alignItems: "center", gap: "5px", padding: 0,
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "11px", letterSpacing: "2px",
              textTransform: "uppercase",
              color: partnerOpen ? T.amber : T.dim,
              transition: "color 0.2s",
            }}
              onMouseEnter={(e) => { e.currentTarget.style.color = T.amber }}
              onMouseLeave={(e) => { if (!partnerOpen) e.currentTarget.style.color = T.dim }}
            >
              Partners
              <svg width="8" height="5" viewBox="0 0 8 5" fill="none" style={{ transform: partnerOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.22s" }}>
                <path d="M1 1L4 4L7 1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </button>

            <AnimatePresence>
              {partnerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -6, scaleY: 0.94 }}
                  animate={{ opacity: 1, y: 0, scaleY: 1 }}
                  exit={{ opacity: 0, y: -6, scaleY: 0.94 }}
                  transition={{ duration: 0.18 }}
                  style={{
                    position: "absolute", top: "calc(100% + 18px)", left: "50%",
                    transform: "translateX(-50%)", width: "248px",
                    background: "#0b0d10", border: `1px solid ${T.border}`,
                    boxShadow: "0 32px 80px rgba(0,0,0,0.85)",
                    zIndex: 300, transformOrigin: "top center", overflow: "hidden",
                  }}
                >
                  <div style={{ padding: "10px 16px 8px", borderBottom: `1px solid ${T.borderSub}`, fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2.5px", color: T.amber, textTransform: "uppercase" }}>
                    Outsource Network
                  </div>
                  {PARTNERS.map((name, i) => (
                    <motion.div key={name}
                      initial={{ opacity: 0, x: -6 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.02, duration: 0.15 }}
                      style={{
                        padding: "10px 16px",
                        fontFamily: "'Barlow Condensed', sans-serif",
                        fontSize: "14px", fontWeight: 600,
                        textTransform: "uppercase", letterSpacing: "0.5px",
                        color: T.dim,
                        borderBottom: i < PARTNERS.length - 1 ? `1px solid ${T.borderSub}` : "none",
                        cursor: "pointer", transition: "all 0.15s",
                        display: "flex", justifyContent: "space-between", alignItems: "center",
                      }}
                      onMouseEnter={(e) => { e.currentTarget.style.color = T.white; e.currentTarget.style.background = T.amberDim; e.currentTarget.style.paddingLeft = "20px" }}
                      onMouseLeave={(e) => { e.currentTarget.style.color = T.dim; e.currentTarget.style.background = "transparent"; e.currentTarget.style.paddingLeft = "16px" }}
                    >
                      <span>{name}</span>
                      <span style={{ fontSize: "10px", color: T.steel }}>→</span>
                    </motion.div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link href="/contact" data-hover style={{
            background: T.amber, color: T.bg,
            padding: "8px 22px", textDecoration: "none",
            fontSize: "10px", letterSpacing: "2.5px",
            textTransform: "uppercase", fontWeight: 700,
            fontFamily: "'JetBrains Mono', monospace",
            transition: "background 0.2s",
          }}
            onMouseEnter={(e) => { e.currentTarget.style.background = T.amberHot }}
            onMouseLeave={(e) => { e.currentTarget.style.background = T.amber }}
          >Get a Quote</Link>
        </div>

        {/* Mobile hamburger */}
        <button className="mobile-menu-btn" onClick={() => setMenuOpen(!menuOpen)} style={{ background: "none", border: "none", cursor: "pointer", padding: "8px", flexDirection: "column", gap: "5px", zIndex: 210 }}>
          {[0,1,2].map(i => (
            <div key={i} style={{
              width: "22px", height: "1.5px", background: menuOpen ? T.amber : T.dim,
              transform: menuOpen ? (i === 0 ? "rotate(45deg) translate(5px,5px)" : i === 2 ? "rotate(-45deg) translate(4px,-5px)" : "scaleX(0)") : "none",
              transition: "all 0.25s ease",
            }} />
          ))}
        </button>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            style={{
              position: "fixed", inset: 0, zIndex: 190,
              background: "rgba(7,8,10,0.97)",
              backdropFilter: "blur(24px)",
              display: "flex", flexDirection: "column",
              justifyContent: "center", alignItems: "center", gap: "40px",
            }}
          >
            {[...NAV_LINKS, { label: "Partners", href: "/contact" }].map((link, i) => (
              <motion.div key={link.href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
              >
                <Link href={link.href} onClick={() => setMenuOpen(false)} style={{
                  fontFamily: "'Barlow Condensed', sans-serif",
                  fontSize: "clamp(28px, 6vw, 40px)", fontWeight: 800,
                  textTransform: "uppercase", letterSpacing: "2px",
                  color: pathname === link.href ? T.amber : T.white,
                  textDecoration: "none",
                }}>{link.label}</Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

// ─── FOOTER ──────────────────────────────────────────────────────────────────
export function Footer() {
  return (
    <footer style={{ borderTop: `1px solid ${T.borderSub}`, background: T.bg }}>
      {/* Upper */}
      <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "56px 48px 44px", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr", gap: "48px", borderBottom: `1px solid ${T.borderSub}` }}>
        {/* Brand */}
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "18px" }}>
            <div style={{ width: "24px", height: "2px", background: `linear-gradient(90deg, ${T.amber}, ${T.blue})` }} />
            <span style={{ fontWeight: 900, fontSize: "14px", letterSpacing: "3px", textTransform: "uppercase", color: T.white }}>
              NEW AGE <span style={{ color: T.amber }}>POWER</span>
            </span>
          </div>
          <p style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "13px", lineHeight: 1.75, color: T.dimLow, maxWidth: "280px", marginBottom: "20px" }}>
            Transformer and substation specialists. Boksburg, Gauteng. Serving South Africa.
          </p>
          <div style={{ padding: "14px 18px", borderLeft: `2px solid ${T.amber}`, background: T.amberDim }}>
            <p style={{ fontFamily: "'Barlow Condensed', sans-serif", fontSize: "14px", fontWeight: 600, fontStyle: "italic" as const, color: T.dim, lineHeight: 1.5 }}>
              "{COMPANY.slogan}"
            </p>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "3px", color: T.amber, textTransform: "uppercase" as const, marginBottom: "18px" }}>Navigation</div>
          {NAV_LINKS.map(l => (
            <Link key={l.href} href={l.href} data-hover style={{ display: "block", fontFamily: "'Barlow Condensed', sans-serif", fontSize: "14px", fontWeight: 600, textTransform: "uppercase" as const, letterSpacing: "1px", color: T.dimLow, textDecoration: "none", marginBottom: "10px", transition: "color 0.2s" }}
              onMouseEnter={(e) => { e.currentTarget.style.color = T.white }}
              onMouseLeave={(e) => { e.currentTarget.style.color = T.dimLow }}
            >{l.label}</Link>
          ))}
        </div>

        {/* Contact */}
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "3px", color: T.amber, textTransform: "uppercase" as const, marginBottom: "18px" }}>Contact</div>
          {[
            { label: "Email",     val: COMPANY.email,    href: `mailto:${COMPANY.email}` },
            { label: "Phone",     val: COMPANY.phone,    href: `tel:${COMPANY.phone}` },
            { label: "Location",  val: COMPANY.location,  href: null },
            { label: "Founder",   val: COMPANY.founder,   href: null },
            { label: "Backed by", val: COMPANY.underwrittenBy, href: null },
          ].map(({ label, val, href }) => (
            <div key={label} style={{ marginBottom: "12px" }}>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", letterSpacing: "2px", color: T.steel, textTransform: "uppercase" as const }}>{label}</div>
              {href ? (
                <a href={href} data-hover style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "13px", color: T.dimLow, marginTop: "2px", textDecoration: "none", display: "block", transition: "color 0.2s" }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = T.amber }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = T.dimLow }}
                >{val}</a>
              ) : (
                <div style={{ fontFamily: "'Inter', sans-serif", fontWeight: 300, fontSize: "13px", color: T.dimLow, marginTop: "2px" }}>{val}</div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Lower */}
      <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "18px 48px", display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "rgba(122,134,148,0.45)", letterSpacing: "2px", textTransform: "uppercase" as const }}>
          © 2024 New Age Power (Pty) Ltd · All Rights Reserved
        </div>
        <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "rgba(122,134,148,0.3)", letterSpacing: "1.5px", textTransform: "uppercase" as const }}>
          SANS 780 · IEC 60076 · ANSI/IEEE C57
        </div>
      </div>
    </footer>
  )
}

// ─── MagneticGlow — kept for backwards compat, now lightweight ────────────────
export function MagneticGlow() { return null }