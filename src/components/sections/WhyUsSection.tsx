"use client";

const pillars = [
    {
        icon: "🏆",
        title: "10+ Years of Excellence",
        description:
            "Over a decade of trusted dental care with thousands of successful treatments — from simple cleanings to full smile makeovers.",
        color: "#1E7FD8",
        bg: "#EBF4FF",
    },
    {
        icon: "🔬",
        title: "Latest Technology",
        description:
            "We use cutting-edge equipment including digital X-rays, 3D scanning, and laser dentistry for precise, painless procedures.",
        color: "#0FA96E",
        bg: "#E8F9F3",
    },
    {
        icon: "😌",
        title: "Painless & Comfortable",
        description:
            "Our gentle approach and modern anaesthesia techniques ensure every visit is stress-free and comfortable — even for anxious patients.",
        color: "#7C3AED",
        bg: "#F3EEFF",
    },
    {
        icon: "💳",
        title: "Flexible EMI Options",
        description:
            "Premium dental care shouldn't be out of reach. We offer 0% interest EMI plans on all major treatments so cost is never a barrier.",
        color: "#EA580C",
        bg: "#FFF3ED",
    },
    {
        icon: "👨‍⚕️",
        title: "Expert Specialists",
        description:
            "Our team of MDS-qualified specialists brings focused expertise to every treatment — cosmetic, restorative, and surgical.",
        color: "#0891B2",
        bg: "#E8F7FC",
    },
    {
        icon: "📍",
        title: "Conveniently Located",
        description:
            "Situated in the heart of Manikonda, Hyderabad — easily accessible from Gachibowli, Kondapur, and Hitec City.",
        color: "#DC2626",
        bg: "#FEF2F2",
    },
];

export default function WhyUsSection() {
    return (
        <section
            id="about"
            style={{
                backgroundColor: "#ffffff",
                padding: "96px 32px",
            }}
        >
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

                {/* ── Top layout: heading left + intro right ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1fr",
                        gap: "64px",
                        alignItems: "center",
                        marginBottom: "80px",
                    }}
                    className="whyus-header"
                >
                    {/* Left */}
                    <div>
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
                            ❤️ Why Choose Us
                        </span>

                        <h2
                            style={{
                                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                                fontWeight: 800,
                                color: "#1A1A2E",
                                lineHeight: 1.2,
                                letterSpacing: "-0.4px",
                                margin: "0 0 20px",
                            }}
                        >
                            Dental Care You Can{" "}
                            <span style={{ color: "#1E7FD8" }}>Trust & Rely On</span>
                        </h2>

                        <p
                            style={{
                                fontSize: "16px",
                                color: "#64748B",
                                lineHeight: 1.8,
                                margin: 0,
                            }}
                        >
                            We combine clinical excellence with genuine patient care. Every
                            visit to BrightSmile is designed to be comfortable, transparent,
                            and tailored to your unique smile goals.
                        </p>
                    </div>

                    {/* Right — large accent card */}
                    <div
                        style={{
                            background: "linear-gradient(145deg, #1E7FD8 0%, #0D5FA0 100%)",
                            borderRadius: "24px",
                            padding: "48px 40px",
                            color: "#ffffff",
                            position: "relative",
                            overflow: "hidden",
                            boxShadow: "0 20px 60px rgba(30,127,216,0.28)",
                        }}
                    >
                        {/* Decorative blob */}
                        <div aria-hidden style={{
                            position: "absolute", top: "-60px", right: "-60px",
                            width: "200px", height: "200px", borderRadius: "50%",
                            backgroundColor: "rgba(255,255,255,0.07)",
                        }} />
                        <div aria-hidden style={{
                            position: "absolute", bottom: "-40px", left: "-40px",
                            width: "160px", height: "160px", borderRadius: "50%",
                            backgroundColor: "rgba(255,255,255,0.05)",
                        }} />

                        <div style={{ fontSize: "48px", marginBottom: "20px" }}>🦷</div>
                        <blockquote
                            style={{
                                fontSize: "18px",
                                fontStyle: "italic",
                                lineHeight: 1.7,
                                color: "rgba(255,255,255,0.92)",
                                margin: "0 0 24px",
                                fontWeight: 400,
                            }}
                        >
                            &ldquo;Our mission is simple — give every patient the healthy,
                            beautiful smile they deserve, with care that feels personal and
                            results that last a lifetime.&rdquo;
                        </blockquote>
                        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                            <div
                                style={{
                                    width: "44px", height: "44px", borderRadius: "50%",
                                    backgroundColor: "rgba(255,255,255,0.2)",
                                    display: "flex", alignItems: "center",
                                    justifyContent: "center", fontSize: "20px",
                                }}
                            >
                                👨‍⚕️
                            </div>
                            <div>
                                <div style={{ fontWeight: 700, fontSize: "15px" }}>
                                    Dr. Ravi Kumar, MDS
                                </div>
                                <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.7)" }}>
                                    Founder & Chief Dental Surgeon
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* ── 6 Pillars Grid ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "24px",
                    }}
                    className="pillars-grid"
                >
                    {pillars.map((pillar) => (
                        <div
                            key={pillar.title}
                            style={{
                                backgroundColor: "#FAFBFC",
                                border: "1px solid #E8EDF2",
                                borderRadius: "18px",
                                padding: "32px 28px",
                                transition: "transform 0.25s ease, box-shadow 0.25s ease, border-color 0.25s ease",
                                cursor: "default",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.transform = "translateY(-5px)";
                                el.style.boxShadow = "0 16px 40px rgba(0,0,0,0.08)";
                                el.style.borderColor = pillar.color + "55";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.transform = "translateY(0)";
                                el.style.boxShadow = "none";
                                el.style.borderColor = "#E8EDF2";
                            }}
                        >
                            {/* Icon */}
                            <div
                                style={{
                                    width: "52px",
                                    height: "52px",
                                    borderRadius: "14px",
                                    backgroundColor: pillar.bg,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    fontSize: "24px",
                                    marginBottom: "18px",
                                }}
                            >
                                {pillar.icon}
                            </div>

                            {/* Title */}
                            <h3
                                style={{
                                    fontSize: "17px",
                                    fontWeight: 700,
                                    color: "#1A1A2E",
                                    margin: "0 0 10px",
                                    lineHeight: 1.3,
                                }}
                            >
                                {pillar.title}
                            </h3>

                            {/* Description */}
                            <p
                                style={{
                                    fontSize: "14px",
                                    color: "#64748B",
                                    lineHeight: 1.75,
                                    margin: 0,
                                }}
                            >
                                {pillar.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* ── Bottom trust badges row ── */}
                <div
                    style={{
                        marginTop: "56px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        gap: "40px",
                        flexWrap: "wrap",
                        padding: "32px",
                        backgroundColor: "#F7F9FC",
                        borderRadius: "16px",
                        border: "1px solid #E2E8F0",
                    }}
                >
                    {[
                        { icon: "✅", text: "ISO Certified Clinic" },
                        { icon: "🛡️", text: "100% Safe & Sterile" },
                        { icon: "⭐", text: "4.9★ Google Reviews" },
                        { icon: "🏅", text: "Award-Winning Care" },
                        { icon: "📋", text: "Transparent Pricing" },
                    ].map((badge) => (
                        <div
                            key={badge.text}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "8px",
                                fontSize: "14px",
                                fontWeight: 600,
                                color: "#1A1A2E",
                            }}
                        >
                            <span style={{ fontSize: "18px" }}>{badge.icon}</span>
                            {badge.text}
                        </div>
                    ))}
                </div>
            </div>

            {/* Responsive */}
            <style>{`
        @media (max-width: 960px) {
          .whyus-header { grid-template-columns: 1fr !important; gap: 40px !important; }
          .pillars-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          .pillars-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
