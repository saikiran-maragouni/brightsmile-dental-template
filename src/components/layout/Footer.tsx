"use client";

import Link from "next/link";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";

const quickLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "About Us", href: "#about" },
    { label: "Our Doctors", href: "#doctor" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "FAQ", href: "#faq" },
    { label: "Book Appointment", href: "#booking" },
];

const socialLinks = [
    {
        label: "Facebook",
        href: "#",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
            </svg>
        ),
    },
    {
        label: "Instagram",
        href: "#",
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
        ),
    },
    {
        label: "WhatsApp",
        href: `https://wa.me/${clinic.whatsapp}`,
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
            </svg>
        ),
    },
    {
        label: "Google Maps",
        href: clinic.googleMapsUrl,
        icon: (
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
            </svg>
        ),
    },
];

export default function Footer() {
    const year = new Date().getFullYear();

    return (
        <footer
            style={{
                background: "linear-gradient(180deg, #111827 0%, #0D1520 100%)",
                color: "rgba(255,255,255,0.75)",
                padding: "72px 32px 0",
            }}
        >
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

                {/* ── Top CTA Banner ── */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "24px",
                        padding: "36px 48px",
                        background: "linear-gradient(135deg, #1E7FD8 0%, #0D5FA0 100%)",
                        borderRadius: "20px",
                        marginBottom: "64px",
                        flexWrap: "wrap",
                        boxShadow: "0 12px 40px rgba(30,127,216,0.3)",
                    }}
                    className="footer-cta"
                >
                    <div>
                        <h3 style={{ fontSize: "1.4rem", fontWeight: 800, color: "#fff", margin: "0 0 6px" }}>
                            Ready to Transform Your Smile? 😁
                        </h3>
                        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "14.5px", margin: 0 }}>
                            Book your free consultation today — no obligations, no pressure.
                        </p>
                    </div>
                    <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                        <Link
                            href="#booking"
                            style={{
                                padding: "12px 24px",
                                backgroundColor: "#ffffff",
                                color: "#1E7FD8",
                                fontSize: "14px",
                                fontWeight: 700,
                                borderRadius: "10px",
                                textDecoration: "none",
                                whiteSpace: "nowrap",
                            }}
                        >
                            📅 Book Appointment
                        </Link>
                        <a
                            href={`tel:${clinic.phone}`}
                            style={{
                                padding: "12px 24px",
                                backgroundColor: "rgba(255,255,255,0.15)",
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: 600,
                                borderRadius: "10px",
                                textDecoration: "none",
                                border: "1px solid rgba(255,255,255,0.3)",
                                whiteSpace: "nowrap",
                            }}
                        >
                            📞 {clinic.phone}
                        </a>
                    </div>
                </div>

                {/* ── 4-col footer grid ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1.5fr 1fr 1fr 1fr",
                        gap: "48px",
                        paddingBottom: "48px",
                        borderBottom: "1px solid rgba(255,255,255,0.08)",
                    }}
                    className="footer-grid"
                >
                    {/* Col 1 — Brand */}
                    <div>
                        <Link href="/" style={{ display: "flex", alignItems: "center", gap: "10px", textDecoration: "none", marginBottom: "16px" }}>
                            <div style={{
                                width: "40px", height: "40px", borderRadius: "12px",
                                backgroundColor: "#1E7FD8", display: "flex",
                                alignItems: "center", justifyContent: "center", fontSize: "20px",
                            }}>
                                🦷
                            </div>
                            <div style={{ lineHeight: 1.2 }}>
                                <div style={{ fontSize: "16px", fontWeight: 700, color: "#fff" }}>BrightSmile</div>
                                <div style={{ fontSize: "10px", color: "#60A5FA", fontWeight: 600, letterSpacing: "1.5px", textTransform: "uppercase" }}>Dental Studio</div>
                            </div>
                        </Link>
                        <p style={{ fontSize: "14px", lineHeight: 1.8, color: "rgba(255,255,255,0.55)", margin: "0 0 24px" }}>
                            Hyderabad&apos;s trusted cosmetic dentistry & implant specialists, committed to transforming smiles with care and precision.
                        </p>
                        {/* Social icons */}
                        <div style={{ display: "flex", gap: "10px" }}>
                            {socialLinks.map((s) => (
                                <a
                                    key={s.label}
                                    href={s.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label={s.label}
                                    style={{
                                        width: "38px", height: "38px", borderRadius: "10px",
                                        backgroundColor: "rgba(255,255,255,0.07)",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "rgba(255,255,255,0.6)",
                                        textDecoration: "none",
                                        transition: "all 0.2s ease",
                                    }}
                                    onMouseEnter={(e) => {
                                        (e.currentTarget as HTMLElement).style.backgroundColor = "#1E7FD8";
                                        (e.currentTarget as HTMLElement).style.color = "#fff";
                                        (e.currentTarget as HTMLElement).style.borderColor = "#1E7FD8";
                                    }}
                                    onMouseLeave={(e) => {
                                        (e.currentTarget as HTMLElement).style.backgroundColor = "rgba(255,255,255,0.07)";
                                        (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.6)";
                                        (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.1)";
                                    }}
                                >
                                    {s.icon}
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Col 2 — Quick links */}
                    <div>
                        <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#fff", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 20px" }}>
                            Quick Links
                        </h4>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                            {quickLinks.map((l) => (
                                <li key={l.href}>
                                    <Link
                                        href={l.href}
                                        style={{
                                            fontSize: "14px",
                                            color: "rgba(255,255,255,0.55)",
                                            textDecoration: "none",
                                            transition: "color 0.2s ease",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "6px",
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "#60A5FA"}
                                        onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)"}
                                    >
                                        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                            <polyline points="9 18 15 12 9 6" />
                                        </svg>
                                        {l.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 3 — Services */}
                    <div>
                        <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#fff", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 20px" }}>
                            Our Services
                        </h4>
                        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "10px" }}>
                            {services.map((s) => (
                                <li key={s.id}>
                                    <Link
                                        href="#services"
                                        style={{
                                            fontSize: "14px",
                                            color: "rgba(255,255,255,0.55)",
                                            textDecoration: "none",
                                            transition: "color 0.2s ease",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "6px",
                                        }}
                                        onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "#60A5FA"}
                                        onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)"}
                                    >
                                        <span style={{ fontSize: "13px" }}>{s.icon}</span>
                                        {s.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Col 4 — Contact */}
                    <div>
                        <h4 style={{ fontSize: "13px", fontWeight: 700, color: "#fff", letterSpacing: "0.08em", textTransform: "uppercase", margin: "0 0 20px" }}>
                            Contact
                        </h4>
                        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {[
                                { icon: "📍", value: clinic.location },
                                { icon: "📞", value: clinic.phone, href: `tel:${clinic.phone}` },
                                { icon: "✉️", value: clinic.email, href: `mailto:${clinic.email}` },
                                { icon: "🕐", value: clinic.hours },
                            ].map((c) => (
                                <div key={c.value} style={{ display: "flex", gap: "10px", alignItems: "flex-start" }}>
                                    <span style={{ fontSize: "15px", flexShrink: 0, marginTop: "1px" }}>{c.icon}</span>
                                    {c.href ? (
                                        <a href={c.href} style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.55)", textDecoration: "none", lineHeight: 1.5, transition: "color 0.2s" }}
                                            onMouseEnter={(e) => (e.currentTarget as HTMLElement).style.color = "#60A5FA"}
                                            onMouseLeave={(e) => (e.currentTarget as HTMLElement).style.color = "rgba(255,255,255,0.55)"}
                                        >
                                            {c.value}
                                        </a>
                                    ) : (
                                        <span style={{ fontSize: "13.5px", color: "rgba(255,255,255,0.55)", lineHeight: 1.5 }}>{c.value}</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Bottom bar ── */}
                <div
                    style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        padding: "20px 0",
                        gap: "16px",
                        flexWrap: "wrap",
                    }}
                    className="footer-bottom"
                >
                    <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.35)", margin: 0 }}>
                        © {year} BrightSmile Dental Studio. All rights reserved.
                    </p>
                    <div style={{ display: "flex", gap: "24px" }}>
                        {["Privacy Policy", "Terms of Service", "Sitemap"].map((item) => (
                            <span
                                key={item}
                                style={{ fontSize: "12.5px", color: "rgba(255,255,255,0.35)", textDecoration: "none", cursor: "default" }}
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* Responsive */}
            <style>{`
        @media (max-width: 1024px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; gap: 32px !important; }
        }
        @media (max-width: 640px) {
          .footer-grid { grid-template-columns: 1fr !important; }
          .footer-cta { flex-direction: column !important; }
          .footer-bottom { flex-direction: column !important; text-align: center !important; }
        }
      `}</style>
        </footer>
    );
}
