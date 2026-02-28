"use client";

import { useState } from "react";
import { faqs } from "@/data/faqs";
import Link from "next/link";

export default function FAQSection() {
    const [openId, setOpenId] = useState<string | null>("f1");

    const toggle = (id: string) => setOpenId(openId === id ? null : id);

    return (
        <section
            id="faq"
            style={{ backgroundColor: "#F7F9FC", padding: "96px 32px" }}
        >
            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>

                {/* ── 2-col layout: left heading, right accordion ── */}
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "340px 1fr",
                        gap: "80px",
                        alignItems: "start",
                    }}
                    className="faq-grid"
                >
                    {/* LEFT — sticky heading */}
                    <div style={{ position: "sticky", top: "100px" }}>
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
                            ❓ FAQ
                        </span>

                        <h2
                            style={{
                                fontSize: "clamp(1.75rem, 3vw, 2.6rem)",
                                fontWeight: 800,
                                color: "#1A1A2E",
                                lineHeight: 1.2,
                                letterSpacing: "-0.4px",
                                margin: "0 0 16px",
                            }}
                        >
                            Common{" "}
                            <span style={{ color: "#1E7FD8" }}>Questions,</span>
                            <br />
                            Clear Answers
                        </h2>

                        <p
                            style={{
                                fontSize: "15px",
                                color: "#64748B",
                                lineHeight: 1.8,
                                margin: "0 0 32px",
                            }}
                        >
                            Still have questions? Our team is happy to help — reach out
                            anytime.
                        </p>

                        {/* Contact CTA */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                            <Link
                                href="#booking"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "12px 22px",
                                    backgroundColor: "#1E7FD8",
                                    color: "#ffffff",
                                    fontSize: "14px",
                                    fontWeight: 600,
                                    borderRadius: "12px",
                                    textDecoration: "none",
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
                                📅 Book a Consultation
                            </Link>
                            <a
                                href="tel:+919876543210"
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "12px 22px",
                                    backgroundColor: "transparent",
                                    color: "#1E7FD8",
                                    fontSize: "14px",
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
                                📞 Call Us Now
                            </a>
                        </div>
                    </div>

                    {/* RIGHT — Accordion */}
                    <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                        {faqs.map((faq, index) => {
                            const isOpen = openId === faq.id;
                            return (
                                <div
                                    key={faq.id}
                                    style={{
                                        backgroundColor: "#ffffff",
                                        borderRadius: "16px",
                                        border: isOpen
                                            ? "1.5px solid rgba(30,127,216,0.4)"
                                            : "1.5px solid #E2E8F0",
                                        overflow: "hidden",
                                        transition: "border-color 0.25s ease, box-shadow 0.25s ease",
                                        boxShadow: isOpen
                                            ? "0 8px 32px rgba(30,127,216,0.1)"
                                            : "0 2px 8px rgba(0,0,0,0.04)",
                                    }}
                                >
                                    {/* Question row — clickable */}
                                    <button
                                        onClick={() => toggle(faq.id)}
                                        aria-expanded={isOpen}
                                        style={{
                                            width: "100%",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "space-between",
                                            gap: "16px",
                                            padding: "22px 24px",
                                            backgroundColor: "transparent",
                                            border: "none",
                                            cursor: "pointer",
                                            textAlign: "left",
                                        }}
                                    >
                                        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                                            {/* Question number */}
                                            <span
                                                style={{
                                                    width: "32px",
                                                    height: "32px",
                                                    borderRadius: "8px",
                                                    backgroundColor: isOpen ? "#1E7FD8" : "#EBF4FF",
                                                    color: isOpen ? "#ffffff" : "#1E7FD8",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "center",
                                                    fontSize: "13px",
                                                    fontWeight: 700,
                                                    flexShrink: 0,
                                                    transition: "all 0.25s ease",
                                                }}
                                            >
                                                {String(index + 1).padStart(2, "0")}
                                            </span>
                                            <span
                                                style={{
                                                    fontSize: "15.5px",
                                                    fontWeight: 600,
                                                    color: isOpen ? "#1E7FD8" : "#1A1A2E",
                                                    lineHeight: 1.4,
                                                    transition: "color 0.2s ease",
                                                }}
                                            >
                                                {faq.question}
                                            </span>
                                        </div>

                                        {/* Chevron */}
                                        <span
                                            style={{
                                                flexShrink: 0,
                                                width: "28px",
                                                height: "28px",
                                                borderRadius: "50%",
                                                backgroundColor: isOpen ? "#1E7FD8" : "#F1F5F9",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                transition: "all 0.3s ease",
                                            }}
                                        >
                                            <svg
                                                width="14"
                                                height="14"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke={isOpen ? "#ffffff" : "#64748B"}
                                                strokeWidth="2.5"
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                style={{
                                                    transform: isOpen ? "rotate(180deg)" : "rotate(0deg)",
                                                    transition: "transform 0.3s ease",
                                                }}
                                            >
                                                <polyline points="6 9 12 15 18 9" />
                                            </svg>
                                        </span>
                                    </button>

                                    {/* Answer — animated expand */}
                                    <div
                                        style={{
                                            maxHeight: isOpen ? "300px" : "0",
                                            overflow: "hidden",
                                            transition: "max-height 0.35s ease",
                                        }}
                                    >
                                        <div
                                            style={{
                                                padding: "0 24px 22px 70px",
                                                fontSize: "14.5px",
                                                color: "#4A5568",
                                                lineHeight: 1.8,
                                                borderTop: "1px solid #F1F5F9",
                                                paddingTop: "16px",
                                            }}
                                        >
                                            {faq.answer}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* Responsive */}
            <style>{`
        @media (max-width: 900px) {
          .faq-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .faq-grid > div:first-child {
            position: static !important;
          }
        }
      `}</style>
        </section>
    );
}
