"use client";

import Link from "next/link";
import Image from "next/image";
import { clinic } from "@/data/clinic";

const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "8,000+", label: "Happy Patients" },
    { value: "4.9★", label: "Google Rating" },
    { value: "50+", label: "Awards Won" },
];

export default function HeroSection() {
    return (
        <section
            style={{
                background: "linear-gradient(135deg, #F0F7FF 0%, #F7F9FC 50%, #EBF4FF 100%)",
                padding: "60px 32px 80px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background decorative circles */}
            <div aria-hidden style={{
                position: "absolute", top: "-120px", right: "-120px",
                width: "500px", height: "500px", borderRadius: "50%",
                background: "radial-gradient(circle, rgba(30,127,216,0.08) 0%, transparent 70%)",
                pointerEvents: "none",
            }} />
            <div aria-hidden style={{
                position: "absolute", bottom: "-80px", left: "-80px",
                width: "350px", height: "350px", borderRadius: "50%",
                background: "radial-gradient(circle, rgba(15,169,110,0.07) 0%, transparent 70%)",
                pointerEvents: "none",
            }} />

            {/* Inner container — 2-column grid */}
            <div
                style={{
                    maxWidth: "1280px",
                    margin: "0 auto",
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "64px",
                    alignItems: "center",
                }}
                className="hero-grid"
            >
                {/* ═══════════ LEFT — Content ═══════════ */}
                <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>

                    {/* Trust badge */}
                    <div style={{ display: "flex", alignItems: "center" }}>
                        <span
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "6px 16px",
                                backgroundColor: "#EBF4FF",
                                color: "#1E7FD8",
                                fontSize: "13px",
                                fontWeight: 600,
                                borderRadius: "999px",
                                border: "1px solid rgba(30,127,216,0.2)",
                                letterSpacing: "0.02em",
                            }}
                        >
                            <span style={{ fontSize: "15px" }}>🏆</span>
                            Hyderabad&apos;s Top-Rated Dental Clinic
                        </span>
                    </div>

                    {/* Headline */}
                    <div>
                        <h1
                            style={{
                                fontSize: "clamp(2rem, 4vw, 3.25rem)",
                                fontWeight: 800,
                                color: "#1A1A2E",
                                lineHeight: 1.15,
                                letterSpacing: "-0.5px",
                                margin: 0,
                            }}
                        >
                            Your Perfect Smile{" "}
                            <span
                                style={{
                                    color: "#1E7FD8",
                                    position: "relative",
                                    display: "inline-block",
                                }}
                            >
                                Starts Here
                                {/* Underline decoration */}
                                <svg
                                    viewBox="0 0 200 12"
                                    style={{
                                        position: "absolute",
                                        bottom: "-6px",
                                        left: 0,
                                        width: "100%",
                                        height: "10px",
                                    }}
                                    preserveAspectRatio="none"
                                >
                                    <path
                                        d="M 0 8 Q 50 0 100 8 Q 150 16 200 8"
                                        stroke="#1E7FD8"
                                        strokeWidth="3"
                                        fill="none"
                                        strokeLinecap="round"
                                        opacity="0.5"
                                    />
                                </svg>
                            </span>
                        </h1>
                        <p
                            style={{
                                marginTop: "20px",
                                fontSize: "17px",
                                color: "#4A5568",
                                lineHeight: 1.75,
                                maxWidth: "480px",
                            }}
                        >
                            World-class cosmetic dentistry & dental implants in{" "}
                            <strong style={{ color: "#1A1A2E" }}>Manikonda, Hyderabad</strong>.
                            Painless procedures, premium results, and a smile you&apos;ll love forever.
                        </p>
                    </div>

                    {/* CTA Buttons */}
                    <div style={{ display: "flex", gap: "14px", flexWrap: "wrap" }}>
                        <Link
                            href="#booking"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "14px 28px",
                                backgroundColor: "#1E7FD8",
                                color: "#fff",
                                fontSize: "15px",
                                fontWeight: 600,
                                borderRadius: "12px",
                                textDecoration: "none",
                                transition: "all 0.25s ease",
                                boxShadow: "0 4px 16px rgba(30,127,216,0.35)",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = "#155FA0";
                                (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = "#1E7FD8";
                                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                            }}
                        >
                            📅 Book Free Consultation
                        </Link>
                        <Link
                            href="#services"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "8px",
                                padding: "14px 28px",
                                backgroundColor: "transparent",
                                color: "#1E7FD8",
                                fontSize: "15px",
                                fontWeight: 600,
                                borderRadius: "12px",
                                textDecoration: "none",
                                border: "2px solid #1E7FD8",
                                transition: "all 0.25s ease",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = "#1E7FD8";
                                (e.currentTarget as HTMLElement).style.color = "#fff";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = "transparent";
                                (e.currentTarget as HTMLElement).style.color = "#1E7FD8";
                            }}
                        >
                            View Services →
                        </Link>
                    </div>

                    {/* Trust line */}
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            fontSize: "13px",
                            color: "#64748B",
                        }}
                    >
                        <span style={{ color: "#0FA96E", fontSize: "16px" }}>✓</span>
                        No waiting · Free consultation · EMI available
                    </div>
                </div>

                {/* ═══════════ RIGHT — Hero Image ═══════════ */}
                <div style={{ position: "relative" }}>
                    {/* Main image card */}
                    <div
                        style={{
                            borderRadius: "24px",
                            overflow: "hidden",
                            aspectRatio: "4/3",
                            position: "relative",
                            boxShadow: "0 24px 64px rgba(30,127,216,0.25)",
                        }}
                    >
                        <Image
                            src="/images/hero/hero-smile.png"
                            alt="Happy patient with a bright smile at BrightSmile Dental Studio"
                            fill
                            style={{ objectFit: "cover", objectPosition: "center top" }}
                            priority
                            sizes="(max-width: 900px) 100vw, 50vw"
                        />

                        {/* Floating badge — rating */}
                        <div
                            className="hero-badge"
                            style={{
                                position: "absolute",
                                bottom: "24px",
                                right: "24px",
                                backgroundColor: "#ffffff",
                                borderRadius: "14px",
                                padding: "10px 16px",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
                            }}
                        >
                            <span style={{ fontSize: "20px" }}>⭐</span>
                            <div>
                                <div style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A2E", lineHeight: 1 }}>4.9 / 5</div>
                                <div style={{ fontSize: "11px", color: "#64748B", marginTop: "2px" }}>Google Rating</div>
                            </div>
                        </div>

                        {/* Floating badge — patients */}
                        <div
                            className="hero-badge"
                            style={{
                                position: "absolute",
                                top: "24px",
                                left: "24px",
                                backgroundColor: "#ffffff",
                                borderRadius: "14px",
                                padding: "10px 16px",
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.18)",
                            }}
                        >
                            <span style={{ fontSize: "20px" }}>😊</span>
                            <div>
                                <div style={{ fontSize: "15px", fontWeight: 700, color: "#1A1A2E", lineHeight: 1 }}>8,000+</div>
                                <div style={{ fontSize: "11px", color: "#64748B", marginTop: "2px" }}>Happy Patients</div>
                            </div>
                        </div>
                    </div>

                    {/* Decorative dot grid */}
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            bottom: "-24px",
                            right: "-24px",
                            width: "120px",
                            height: "120px",
                            backgroundImage: "radial-gradient(circle, #1E7FD8 1.5px, transparent 1.5px)",
                            backgroundSize: "16px 16px",
                            opacity: 0.2,
                            zIndex: -1,
                        }}
                    />
                </div>
            </div>

            {/* ═══════════ Stats Row ═══════════ */}
            <div
                style={{
                    maxWidth: "1280px",
                    margin: "64px auto 0",
                    display: "grid",
                    gridTemplateColumns: "repeat(4, 1fr)",
                    gap: "1px",
                    backgroundColor: "#E2E8F0",
                    borderRadius: "16px",
                    overflow: "hidden",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.06)",
                }}
                className="stats-grid"
            >
                {stats.map((stat) => (
                    <div
                        key={stat.label}
                        style={{
                            backgroundColor: "#ffffff",
                            padding: "28px 24px",
                            textAlign: "center",
                        }}
                    >
                        <div
                            style={{
                                fontSize: "clamp(1.6rem, 3vw, 2.25rem)",
                                fontWeight: 800,
                                color: "#1E7FD8",
                                lineHeight: 1,
                            }}
                        >
                            {stat.value}
                        </div>
                        <div
                            style={{
                                fontSize: "13px",
                                color: "#64748B",
                                fontWeight: 500,
                                marginTop: "8px",
                                letterSpacing: "0.02em",
                            }}
                        >
                            {stat.label}
                        </div>
                    </div>
                ))}
            </div>

            {/* Responsive CSS */}
            <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .hero-badge {
            display: none !important;
          }
        }
        @media (max-width: 600px) {
          .stats-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
      `}</style>
        </section>
    );
}
