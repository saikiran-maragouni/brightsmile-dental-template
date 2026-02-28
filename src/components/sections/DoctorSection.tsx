"use client";

import Link from "next/link";
import Image from "next/image";

const doctor = {
    name: "Dr. Ravi Kumar",
    credentials: "MDS – Prosthodontics & Implantology",
    experience: "12+ Years",
    bio: "Dr. Ravi Kumar is a highly acclaimed prosthodontist and implant specialist with over 12 years of experience transforming smiles across Hyderabad. A gold medallist from Manipal University, he has trained at leading dental institutes in Germany and the USA, bringing world-class techniques to BrightSmile Dental Studio.",
    specializations: [
        "Dental Implants & Full Arch Restoration",
        "Smile Makeovers & Aesthetic Dentistry",
        "Porcelain Veneers & Crowns",
        "Clear Aligner Therapy",
    ],
    achievements: [
        { icon: "🎓", label: "Gold Medallist", sublabel: "Manipal University" },
        { icon: "🌍", label: "International Training", sublabel: "Germany & USA" },
        { icon: "🏆", label: "Best Dentist Award", sublabel: "Hyderabad Dental Association 2022" },
        { icon: "📄", label: "12+ Publications", sublabel: "Peer-Reviewed Journals" },
    ],
};

const team = [
    {
        name: "Dr. Sneha Patel",
        role: "Cosmetic Dentist",
        credentials: "BDS, MDS – Aesthetic Dentistry",
        icon: "👩‍⚕️",
        color: "#0FA96E",
        bg: "#E8F9F3",
    },
    {
        name: "Dr. Arjun Mehta",
        role: "Orthodontist",
        credentials: "BDS, MDS – Orthodontics",
        icon: "👨‍⚕️",
        color: "#7C3AED",
        bg: "#F3EEFF",
    },
    {
        name: "Dr. Priya Nair",
        role: "Oral Surgeon",
        credentials: "BDS, MDS – Oral Surgery",
        icon: "👩‍⚕️",
        color: "#EA580C",
        bg: "#FFF3ED",
    },
];

export default function DoctorSection() {
    return (
        <section
            id="doctor"
            style={{ backgroundColor: "#ffffff", padding: "96px 32px" }}
        >
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

                {/* ── Section label ── */}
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
                        👨‍⚕️ Meet Our Team
                    </span>
                    <h2
                        style={{
                            fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                            fontWeight: 800,
                            color: "#1A1A2E",
                            lineHeight: 1.2,
                            letterSpacing: "-0.4px",
                            margin: 0,
                        }}
                    >
                        Led by{" "}
                        <span style={{ color: "#1E7FD8" }}>Award-Winning Specialists</span>
                    </h2>
                </div>

                {/* ── Chief Doctor Card ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "400px 1fr",
                        gap: "56px",
                        alignItems: "center",
                        backgroundColor: "#F7F9FC",
                        borderRadius: "28px",
                        padding: "56px",
                        marginBottom: "56px",
                        border: "1px solid #E2E8F0",
                        position: "relative",
                        overflow: "hidden",
                    }}
                    className="doctor-card"
                >
                    {/* Decorative accent */}
                    <div aria-hidden style={{
                        position: "absolute", top: 0, left: 0,
                        width: "6px", height: "100%",
                        background: "linear-gradient(180deg, #1E7FD8 0%, #0FA96E 100%)",
                        borderRadius: "28px 0 0 28px",
                    }} />

                    {/* Left — Avatar card */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "24px" }}>
                        {/* Avatar — real photo */}
                        <div
                            style={{
                                width: "200px",
                                height: "200px",
                                borderRadius: "28px",
                                overflow: "hidden",
                                boxShadow: "0 20px 60px rgba(30,127,216,0.25)",
                                position: "relative",
                                flexShrink: 0,
                            }}
                        >
                            <Image
                                src="/images/doctors/dr-ravi-kumar.png"
                                alt="Dr. Ravi Kumar — Chief Prosthodontist at BrightSmile Dental Studio"
                                fill
                                style={{ objectFit: "cover", objectPosition: "center top" }}
                                sizes="200px"
                            />
                            {/* Verified badge */}
                            <div style={{
                                position: "absolute",
                                bottom: "8px",
                                right: "8px",
                                width: "36px",
                                height: "36px",
                                borderRadius: "50%",
                                backgroundColor: "#0FA96E",
                                border: "3px solid #fff",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "16px",
                            }}>
                                ✓
                            </div>
                        </div>

                        <div style={{ textAlign: "center" }}>
                            <div style={{ fontSize: "22px", fontWeight: 800, color: "#1A1A2E" }}>
                                {doctor.name}
                            </div>
                            <div style={{ fontSize: "13.5px", color: "#1E7FD8", fontWeight: 600, marginTop: "6px" }}>
                                {doctor.credentials}
                            </div>
                            <div
                                style={{
                                    marginTop: "12px",
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "6px",
                                    padding: "5px 14px",
                                    backgroundColor: "#EBF4FF",
                                    color: "#1E7FD8",
                                    fontSize: "13px",
                                    fontWeight: 600,
                                    borderRadius: "999px",
                                }}
                            >
                                ⏱ {doctor.experience} Experience
                            </div>
                        </div>

                        <Link
                            href="#booking"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                gap: "8px",
                                padding: "12px 24px",
                                backgroundColor: "#1E7FD8",
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: 600,
                                borderRadius: "12px",
                                textDecoration: "none",
                                width: "100%",
                                transition: "all 0.25s ease",
                                boxShadow: "0 4px 16px rgba(30,127,216,0.3)",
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
                            📅 Book with Dr. Ravi
                        </Link>
                    </div>

                    {/* Right — Info */}
                    <div>
                        <p style={{
                            fontSize: "15.5px",
                            color: "#4A5568",
                            lineHeight: 1.85,
                            margin: "0 0 32px",
                        }}>
                            {doctor.bio}
                        </p>

                        {/* Specializations */}
                        <div style={{ marginBottom: "32px" }}>
                            <div style={{ fontSize: "13px", fontWeight: 700, color: "#64748B", letterSpacing: "0.08em", textTransform: "uppercase", marginBottom: "14px" }}>
                                Specializations
                            </div>
                            <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                                {doctor.specializations.map((s) => (
                                    <div key={s} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                                        <div style={{
                                            width: "20px", height: "20px", borderRadius: "50%",
                                            backgroundColor: "#EBF4FF", display: "flex",
                                            alignItems: "center", justifyContent: "center", flexShrink: 0,
                                        }}>
                                            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#1E7FD8" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                                                <polyline points="20 6 9 17 4 12" />
                                            </svg>
                                        </div>
                                        <span style={{ fontSize: "14.5px", color: "#374151", fontWeight: 500 }}>{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Achievements grid */}
                        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }} className="achievements-grid">
                            {doctor.achievements.map((a) => (
                                <div key={a.label} style={{
                                    display: "flex", alignItems: "flex-start", gap: "10px",
                                    padding: "14px 16px",
                                    backgroundColor: "#ffffff",
                                    borderRadius: "12px",
                                    border: "1px solid #E2E8F0",
                                }}>
                                    <span style={{ fontSize: "22px", flexShrink: 0 }}>{a.icon}</span>
                                    <div>
                                        <div style={{ fontSize: "13.5px", fontWeight: 700, color: "#1A1A2E", lineHeight: 1.3 }}>{a.label}</div>
                                        <div style={{ fontSize: "12px", color: "#64748B", marginTop: "3px" }}>{a.sublabel}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* ── Supporting Doctors ── */}
                <div style={{ marginBottom: "16px" }}>
                    <h3 style={{
                        fontSize: "20px",
                        fontWeight: 700,
                        color: "#1A1A2E",
                        marginBottom: "24px",
                        textAlign: "center",
                    }}>
                        Our Specialist Team
                    </h3>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }} className="team-grid">
                        {team.map((member) => (
                            <div
                                key={member.name}
                                style={{
                                    backgroundColor: "#F7F9FC",
                                    border: "1px solid #E2E8F0",
                                    borderRadius: "20px",
                                    padding: "28px 24px",
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "16px",
                                    transition: "all 0.25s ease",
                                    cursor: "default",
                                }}
                                onMouseEnter={(e) => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.transform = "translateY(-4px)";
                                    el.style.boxShadow = "0 12px 32px rgba(0,0,0,0.08)";
                                    el.style.borderColor = member.color + "44";
                                }}
                                onMouseLeave={(e) => {
                                    const el = e.currentTarget as HTMLElement;
                                    el.style.transform = "translateY(0)";
                                    el.style.boxShadow = "none";
                                    el.style.borderColor = "#E2E8F0";
                                }}
                            >
                                <div style={{
                                    width: "60px", height: "60px", borderRadius: "16px",
                                    backgroundColor: member.bg,
                                    display: "flex", alignItems: "center",
                                    justifyContent: "center", fontSize: "28px", flexShrink: 0,
                                }}>
                                    {member.icon}
                                </div>
                                <div>
                                    <div style={{ fontSize: "16px", fontWeight: 700, color: "#1A1A2E" }}>{member.name}</div>
                                    <div style={{ fontSize: "13px", fontWeight: 600, color: member.color, marginTop: "3px" }}>{member.role}</div>
                                    <div style={{ fontSize: "12px", color: "#64748B", marginTop: "4px" }}>{member.credentials}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Responsive */}
            <style>{`
        @media (max-width: 960px) {
          .doctor-card { grid-template-columns: 1fr !important; padding: 36px 28px !important; }
          .team-grid { grid-template-columns: 1fr !important; }
          .achievements-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .team-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
