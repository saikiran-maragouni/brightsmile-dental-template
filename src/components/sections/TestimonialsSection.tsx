"use client";

import { testimonials } from "@/data/testimonials";

function StarRating({ rating }: { rating: number }) {
    return (
        <div style={{ display: "flex", gap: "3px" }}>
            {Array.from({ length: 5 }).map((_, i) => (
                <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill={i < rating ? "#FBBF24" : "#E2E8F0"}
                >
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
            ))}
        </div>
    );
}

export default function TestimonialsSection() {
    return (
        <section
            id="testimonials"
            style={{
                background: "linear-gradient(160deg, #F0F7FF 0%, #F7F9FC 60%, #EBF4FF 100%)",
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
                        ⭐ Patient Reviews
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
                        Real Smiles,{" "}
                        <span style={{ color: "#1E7FD8" }}>Real Stories</span>
                    </h2>

                    <p
                        style={{
                            fontSize: "16.5px",
                            color: "#64748B",
                            lineHeight: 1.75,
                            maxWidth: "500px",
                            margin: "0 auto 28px",
                        }}
                    >
                        Don&apos;t just take our word for it — hear from patients whose lives we&apos;ve
                        transformed, one smile at a time.
                    </p>

                    {/* Google Rating badge */}
                    <div
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "12px",
                            padding: "12px 24px",
                            backgroundColor: "#ffffff",
                            borderRadius: "14px",
                            border: "1px solid #E2E8F0",
                            boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
                        }}
                    >
                        {/* Google G icon */}
                        <svg width="22" height="22" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                            <span style={{ fontWeight: 700, fontSize: "16px", color: "#1A1A2E" }}>4.9</span>
                            <div style={{ display: "flex", gap: "2px" }}>
                                {[1, 2, 3, 4, 5].map(i => (
                                    <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#FBBF24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                ))}
                            </div>
                            <span style={{ fontSize: "13.5px", color: "#64748B", fontWeight: 500 }}>
                                based on 340+ Google reviews
                            </span>
                        </div>
                    </div>
                </div>

                {/* ── Testimonial Cards Grid ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(2, 1fr)",
                        gap: "24px",
                    }}
                    className="testimonials-grid"
                >
                    {testimonials.map((t, index) => (
                        <div
                            key={t.id}
                            style={{
                                backgroundColor: "#ffffff",
                                borderRadius: "20px",
                                padding: "32px",
                                border: "1px solid #E2E8F0",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                                position: "relative",
                                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                                cursor: "default",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.transform = "translateY(-5px)";
                                el.style.boxShadow = "0 16px 48px rgba(30,127,216,0.12)";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.transform = "translateY(0)";
                                el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.05)";
                            }}
                        >
                            {/* Large quote mark */}
                            <div
                                aria-hidden
                                style={{
                                    position: "absolute",
                                    top: "20px",
                                    right: "28px",
                                    fontSize: "72px",
                                    lineHeight: 1,
                                    color: "#EBF4FF",
                                    fontFamily: "Georgia, serif",
                                    userSelect: "none",
                                }}
                            >
                                &ldquo;
                            </div>

                            {/* Stars + treatment tag */}
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "space-between",
                                    marginBottom: "16px",
                                    flexWrap: "wrap",
                                    gap: "8px",
                                }}
                            >
                                <StarRating rating={t.rating} />
                                <span
                                    style={{
                                        padding: "3px 10px",
                                        backgroundColor: "#EBF4FF",
                                        color: "#1E7FD8",
                                        fontSize: "11.5px",
                                        fontWeight: 600,
                                        borderRadius: "999px",
                                        letterSpacing: "0.02em",
                                    }}
                                >
                                    {t.treatment}
                                </span>
                            </div>

                            {/* Review text */}
                            <p
                                style={{
                                    fontSize: "15px",
                                    color: "#374151",
                                    lineHeight: 1.8,
                                    margin: "0 0 24px",
                                    fontStyle: "italic",
                                }}
                            >
                                &ldquo;{t.review}&rdquo;
                            </p>

                            {/* Patient info */}
                            <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                                {/* Avatar */}
                                <div
                                    style={{
                                        width: "44px",
                                        height: "44px",
                                        borderRadius: "50%",
                                        background: `linear-gradient(135deg, ${index % 4 === 0 ? "#1E7FD8, #0D5FA0" :
                                                index % 4 === 1 ? "#0FA96E, #097A50" :
                                                    index % 4 === 2 ? "#7C3AED, #5B21B6" :
                                                        "#EA580C, #C2410C"
                                            })`,
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        fontSize: "18px",
                                        flexShrink: 0,
                                    }}
                                >
                                    😊
                                </div>
                                <div>
                                    <div
                                        style={{
                                            fontWeight: 700,
                                            fontSize: "15px",
                                            color: "#1A1A2E",
                                            lineHeight: 1.2,
                                        }}
                                    >
                                        {t.name}
                                    </div>
                                    <div
                                        style={{
                                            fontSize: "12.5px",
                                            color: "#64748B",
                                            marginTop: "3px",
                                            display: "flex",
                                            alignItems: "center",
                                            gap: "4px",
                                        }}
                                    >
                                        📍 {t.location}
                                    </div>
                                </div>
                                {/* Verified check */}
                                <div
                                    style={{
                                        marginLeft: "auto",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "4px",
                                        fontSize: "12px",
                                        color: "#0FA96E",
                                        fontWeight: 600,
                                    }}
                                >
                                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#0FA96E" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                                        <polyline points="22 4 12 14.01 9 11.01" />
                                    </svg>
                                    Verified
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Bottom row — overall stats ── */}
                <div
                    style={{
                        marginTop: "56px",
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "1px",
                        backgroundColor: "#E2E8F0",
                        borderRadius: "16px",
                        overflow: "hidden",
                        boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
                    }}
                    className="review-stats"
                >
                    {[
                        { value: "340+", label: "Google Reviews", icon: "💬" },
                        { value: "4.9★", label: "Average Rating", icon: "⭐" },
                        { value: "98%", label: "Would Recommend", icon: "❤️" },
                    ].map((stat) => (
                        <div
                            key={stat.label}
                            style={{
                                backgroundColor: "#ffffff",
                                padding: "28px 20px",
                                textAlign: "center",
                            }}
                        >
                            <div style={{ fontSize: "24px", marginBottom: "8px" }}>{stat.icon}</div>
                            <div
                                style={{
                                    fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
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
                                    marginTop: "6px",
                                }}
                            >
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Responsive */}
            <style>{`
        @media (max-width: 768px) {
          .testimonials-grid { grid-template-columns: 1fr !important; }
          .review-stats { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
