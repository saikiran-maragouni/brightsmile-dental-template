"use client";

import Image from "next/image";
import { useState } from "react";
import Link from "next/link";

const beforeAfterImages = [
    { src: "/images/gallery/before-after-1.png", label: "Smile Makeover" },
    { src: "/images/gallery/before-after-2.png", label: "Porcelain Veneers" },
    { src: "/images/gallery/before-after-3.png", label: "Teeth Whitening" },
    { src: "/images/gallery/before-after-4.png", label: "Dental Implants" },
    { src: "/images/gallery/before-after-5.png", label: "Clear Aligners" },
];

const happyPatients = [
    { src: "/images/gallery/gallery-1.png", label: "Happy Patient" },
    { src: "/images/gallery/gallery-2.png", label: "Happy Patient" },
    { src: "/images/gallery/gallery-3.png", label: "Happy Patient" },
    { src: "/images/gallery/gallery-4.png", label: "Happy Patient" },
];

export default function GallerySection() {
    const [lightbox, setLightbox] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<"results" | "patients">("results");

    const activeImages = activeTab === "results" ? beforeAfterImages : happyPatients;

    return (
        <section
            id="gallery"
            style={{ backgroundColor: "#F7F9FC", padding: "96px 32px" }}
        >
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

                {/* ── Header ── */}
                <div style={{ textAlign: "center", marginBottom: "48px" }}>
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
                        🖼️ Gallery
                    </span>
                    <h2
                        style={{
                            fontSize: "clamp(1.75rem, 3vw, 2.6rem)",
                            fontWeight: 800,
                            color: "#1A1A2E",
                            lineHeight: 1.2,
                            letterSpacing: "-0.4px",
                            margin: "0 0 14px",
                        }}
                    >
                        Real Results,{" "}
                        <span style={{ color: "#1E7FD8" }}>Real Smiles</span>
                    </h2>
                    <p style={{ fontSize: "15.5px", color: "#64748B", maxWidth: "560px", margin: "0 auto 32px", lineHeight: 1.7 }}>
                        Every smile tells a story. See the transformations our patients have trusted us with.
                    </p>

                    {/* Tabs */}
                    <div
                        style={{
                            display: "inline-flex",
                            backgroundColor: "#ffffff",
                            borderRadius: "14px",
                            padding: "5px",
                            boxShadow: "0 2px 12px rgba(0,0,0,0.07)",
                            border: "1px solid #E2E8F0",
                        }}
                    >
                        {(["results", "patients"] as const).map((tab) => (
                            <button
                                key={tab}
                                onClick={() => setActiveTab(tab)}
                                style={{
                                    padding: "9px 24px",
                                    borderRadius: "10px",
                                    border: "none",
                                    fontSize: "14px",
                                    fontWeight: 600,
                                    cursor: "pointer",
                                    transition: "all 0.2s ease",
                                    backgroundColor: activeTab === tab ? "#1E7FD8" : "transparent",
                                    color: activeTab === tab ? "#ffffff" : "#64748B",
                                    boxShadow: activeTab === tab ? "0 4px 12px rgba(30,127,216,0.3)" : "none",
                                }}
                            >
                                {tab === "results" ? "✨ Before & After" : "😊 Happy Patients"}
                            </button>
                        ))}
                    </div>
                </div>

                {/* ── Image Grid ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "repeat(3, 1fr)",
                        gap: "16px",
                    }}
                    className="gallery-grid"
                >
                    {activeImages.map((img) => (
                        <div
                            key={img.src}
                            onClick={() => setLightbox(img.src)}
                            style={{
                                position: "relative",
                                borderRadius: "16px",
                                overflow: "hidden",
                                cursor: "pointer",
                                height: "280px",
                                boxShadow: "0 4px 20px rgba(0,0,0,0.07)",
                                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                            }}
                            onMouseEnter={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.transform = "scale(1.02)";
                                el.style.boxShadow = "0 16px 48px rgba(0,0,0,0.15)";
                            }}
                            onMouseLeave={(e) => {
                                const el = e.currentTarget as HTMLElement;
                                el.style.transform = "scale(1)";
                                el.style.boxShadow = "0 4px 20px rgba(0,0,0,0.07)";
                            }}
                        >
                            <Image
                                src={img.src}
                                alt={`${img.label} — BrightSmile Dental Studio`}
                                fill
                                style={{ objectFit: "cover", objectPosition: "center top" }}
                                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            />
                            {/* Hover overlay */}
                            <div
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    background: "linear-gradient(to top, rgba(15,30,60,0.75) 0%, transparent 55%)",
                                    display: "flex",
                                    alignItems: "flex-end",
                                    padding: "16px",
                                    opacity: 0,
                                    transition: "opacity 0.3s ease",
                                }}
                                className="gallery-overlay"
                            >
                                <span style={{
                                    fontSize: "13px",
                                    fontWeight: 600,
                                    color: "#ffffff",
                                    backgroundColor: "rgba(255,255,255,0.18)",
                                    backdropFilter: "blur(4px)",
                                    padding: "5px 14px",
                                    borderRadius: "999px",
                                }}>
                                    🔍 {img.label}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>

                {/* ── Bottom CTA ── */}
                <div style={{ textAlign: "center", marginTop: "56px" }}>
                    <p style={{ fontSize: "15px", color: "#64748B", marginBottom: "20px" }}>
                        Want to join our gallery of happy smiles?
                    </p>
                    <Link
                        href="#booking"
                        style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "8px",
                            padding: "14px 32px",
                            backgroundColor: "#1E7FD8",
                            color: "#ffffff",
                            fontSize: "15px",
                            fontWeight: 700,
                            borderRadius: "12px",
                            textDecoration: "none",
                            boxShadow: "0 6px 20px rgba(30,127,216,0.35)",
                            transition: "all 0.25s ease",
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
                        📅 Book Your Transformation
                    </Link>
                </div>
            </div>

            {/* ── Lightbox ── */}
            {lightbox && (
                <div
                    onClick={() => setLightbox(null)}
                    style={{
                        position: "fixed",
                        inset: 0,
                        backgroundColor: "rgba(0,0,0,0.88)",
                        zIndex: 1000,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        padding: "24px",
                        backdropFilter: "blur(6px)",
                    }}
                >
                    <div
                        style={{
                            position: "relative",
                            maxWidth: "900px",
                            width: "100%",
                            maxHeight: "85vh",
                            borderRadius: "20px",
                            overflow: "hidden",
                            aspectRatio: "4/3",
                        }}
                        onClick={(e) => e.stopPropagation()}
                    >
                        <Image
                            src={lightbox}
                            alt="Gallery image enlarged"
                            fill
                            style={{ objectFit: "contain" }}
                            sizes="90vw"
                        />
                    </div>
                    {/* Close button */}
                    <button
                        onClick={() => setLightbox(null)}
                        style={{
                            position: "fixed",
                            top: "24px",
                            right: "24px",
                            width: "44px",
                            height: "44px",
                            borderRadius: "50%",
                            backgroundColor: "rgba(255,255,255,0.15)",
                            border: "1px solid rgba(255,255,255,0.3)",
                            color: "#ffffff",
                            fontSize: "20px",
                            cursor: "pointer",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            backdropFilter: "blur(8px)",
                        }}
                    >
                        ✕
                    </button>
                </div>
            )}

            {/* Responsive + overlay hover */}
            <style>{`
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: repeat(2, 1fr) !important;
          }
        }
        @media (max-width: 480px) {
          .gallery-grid {
            grid-template-columns: 1fr !important;
          }
        }
        .gallery-grid > div:hover .gallery-overlay {
          opacity: 1 !important;
        }
      `}</style>
        </section>
    );
}
