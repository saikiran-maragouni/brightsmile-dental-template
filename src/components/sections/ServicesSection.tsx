"use client";

import Link from "next/link";
import { services } from "@/data/services";

export default function ServicesSection() {
    return (
        <section
            id="services"
            style={{
                backgroundColor: "#F7F9FC",
                padding: "96px 32px",
            }}
        >
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

                {/* ── Section Header ── */}
                <div style={{ textAlign: "center", marginBottom: "64px" }}>
                    <span
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "6px",
                            padding: "5px 16px",
                            backgroundColor: "#EBF4FF",
                            color: "#1E7FD8",
                            fontSize: "13px",
                            fontWeight: 600,
                            borderRadius: "999px",
                            border: "1px solid rgba(30,127,216,0.18)",
                            marginBottom: "18px",
                            letterSpacing: "0.03em",
                        }}
                    >
                        🦷 Our Services
                    </span>

                    <h2
                        style={{
                            fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                            fontWeight: 800,
                            color: "#1A1A2E",
                            lineHeight: 1.2,
                            letterSpacing: "-0.4px",
                            margin: "0 0 16px",
                        }}
                    >
                        Everything Your Smile Needs,{" "}
                        <span style={{ color: "#1E7FD8" }}>Under One Roof</span>
                    </h2>

                    <p
                        style={{
                            fontSize: "16.5px",
                            color: "#64748B",
                            lineHeight: 1.75,
                            maxWidth: "520px",
                            margin: "0 auto",
                        }}
                    >
                        From routine care to high-end cosmetic transformations — our expert
                        team delivers exceptional results with the latest technology.
                    </p>
                </div>

                {/* ── Cards Grid ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "24px",
                    }}
                    className="services-grid"
                >
                    {services.map((service) => (
                        <ServiceCard key={service.id} service={service} />
                    ))}
                </div>

                {/* ── Bottom CTA strip ── */}
                <div
                    style={{
                        marginTop: "64px",
                        borderRadius: "20px",
                        background: "linear-gradient(135deg, #1E7FD8 0%, #0D5FA0 100%)",
                        padding: "40px 48px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "24px",
                        flexWrap: "wrap",
                        boxShadow: "0 12px 40px rgba(30,127,216,0.25)",
                    }}
                    className="cta-strip"
                >
                    <div>
                        <h3
                            style={{
                                fontSize: "1.4rem",
                                fontWeight: 700,
                                color: "#ffffff",
                                margin: "0 0 6px",
                            }}
                        >
                            Not sure which treatment is right for you?
                        </h3>
                        <p style={{ color: "rgba(255,255,255,0.75)", fontSize: "15px", margin: 0 }}>
                            Book a free 15-minute consultation with our specialists.
                        </p>
                    </div>
                    <Link
                        href="#booking"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "13px 28px",
                            backgroundColor: "#ffffff",
                            color: "#1E7FD8",
                            fontSize: "15px",
                            fontWeight: 700,
                            borderRadius: "12px",
                            textDecoration: "none",
                            whiteSpace: "nowrap",
                            transition: "all 0.25s ease",
                            boxShadow: "0 4px 12px rgba(0,0,0,0.12)",
                            flexShrink: 0,
                        }}
                        onMouseEnter={(e) => {
                            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                            (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 24px rgba(0,0,0,0.18)";
                        }}
                        onMouseLeave={(e) => {
                            (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                            (e.currentTarget as HTMLElement).style.boxShadow = "0 4px 12px rgba(0,0,0,0.12)";
                        }}
                    >
                        📅 Book Free Consultation →
                    </Link>
                </div>
            </div>

            {/* Responsive */}
            <style>{`
        @media (max-width: 960px) {
          .services-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .services-grid { grid-template-columns: 1fr !important; }
          .cta-strip { flex-direction: column; text-align: center; padding: 32px 24px !important; }
        }
      `}</style>
        </section>
    );
}

/* ─── Individual Service Card ─── */
function ServiceCard({ service }: { service: (typeof services)[0] }) {
    return (
        <div
            style={{
                backgroundColor: "#ffffff",
                borderRadius: "18px",
                padding: "32px 28px",
                border: service.highlight
                    ? "2px solid rgba(30,127,216,0.35)"
                    : "1px solid #E2E8F0",
                position: "relative",
                cursor: "default",
                transition: "transform 0.28s ease, box-shadow 0.28s ease",
                boxShadow: service.highlight
                    ? "0 8px 32px rgba(30,127,216,0.12)"
                    : "0 2px 12px rgba(0,0,0,0.05)",
            }}
            onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(-6px)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                    "0 16px 48px rgba(30,127,216,0.16)";
            }}
            onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                (e.currentTarget as HTMLElement).style.boxShadow = service.highlight
                    ? "0 8px 32px rgba(30,127,216,0.12)"
                    : "0 2px 12px rgba(0,0,0,0.05)";
            }}
        >
            {/* Popular badge */}
            {service.highlight && (
                <span
                    style={{
                        position: "absolute",
                        top: "16px",
                        right: "16px",
                        padding: "3px 10px",
                        backgroundColor: "#1E7FD8",
                        color: "#ffffff",
                        fontSize: "11px",
                        fontWeight: 700,
                        borderRadius: "999px",
                        letterSpacing: "0.04em",
                        textTransform: "uppercase",
                    }}
                >
                    Popular
                </span>
            )}

            {/* Icon */}
            <div
                style={{
                    width: "56px",
                    height: "56px",
                    borderRadius: "16px",
                    backgroundColor: service.highlight ? "#EBF4FF" : "#F7F9FC",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "26px",
                    marginBottom: "20px",
                    border: service.highlight
                        ? "1px solid rgba(30,127,216,0.2)"
                        : "1px solid #E2E8F0",
                }}
            >
                {service.icon}
            </div>

            {/* Title */}
            <h3
                style={{
                    fontSize: "18px",
                    fontWeight: 700,
                    color: "#1A1A2E",
                    margin: "0 0 10px",
                    lineHeight: 1.3,
                }}
            >
                {service.title}
            </h3>

            {/* Description */}
            <p
                style={{
                    fontSize: "14.5px",
                    color: "#64748B",
                    lineHeight: 1.7,
                    margin: "0 0 20px",
                }}
            >
                {service.description}
            </p>

            {/* Learn more link */}
            <span
                style={{
                    fontSize: "13.5px",
                    fontWeight: 600,
                    color: "#1E7FD8",
                    display: "flex",
                    alignItems: "center",
                    gap: "4px",
                }}
            >
                Learn more{" "}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
            </span>
        </div>
    );
}
