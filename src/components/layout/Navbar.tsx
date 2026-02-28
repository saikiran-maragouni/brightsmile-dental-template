"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { clinic } from "@/data/clinic";

const navLinks = [
    { label: "Home", href: "/" },
    { label: "Services", href: "#services" },
    { label: "About", href: "#about" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
];

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <>
            <header
                style={{
                    position: "fixed",
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 50,
                    transition: "all 0.3s ease",
                    backgroundColor: isScrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.90)",
                    backdropFilter: "blur(12px)",
                    borderBottom: isScrolled ? "1px solid #E2E8F0" : "1px solid transparent",
                    boxShadow: isScrolled ? "0 2px 16px rgba(0,0,0,0.06)" : "none",
                }}
            >
                {/* ─── Main bar ─── */}
                <div
                    style={{
                        maxWidth: "1280px",
                        margin: "0 auto",
                        padding: "0 32px",
                        height: "72px",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "32px",
                    }}
                >
                    {/* ── LOGO (left) ── */}
                    <Link
                        href="/"
                        onClick={closeMenu}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                            textDecoration: "none",
                            flexShrink: 0,
                        }}
                    >
                        <div
                            style={{
                                width: "40px",
                                height: "40px",
                                borderRadius: "12px",
                                backgroundColor: "#1E7FD8",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontSize: "20px",
                                flexShrink: 0,
                            }}
                        >
                            🦷
                        </div>
                        <div style={{ display: "flex", flexDirection: "column", lineHeight: 1.1 }}>
                            <span
                                style={{
                                    fontSize: "17px",
                                    fontWeight: 700,
                                    color: "#1A1A2E",
                                    letterSpacing: "-0.3px",
                                }}
                            >
                                BrightSmile
                            </span>
                            <span
                                style={{
                                    fontSize: "10px",
                                    fontWeight: 600,
                                    color: "#1E7FD8",
                                    letterSpacing: "1.5px",
                                    textTransform: "uppercase",
                                }}
                            >
                                Dental Studio
                            </span>
                        </div>
                    </Link>

                    {/* ── NAV LINKS (center) ── */}
                    <nav
                        style={{
                            display: "none",
                            // shown via media query workaround below
                        }}
                        className="desktop-nav"
                    >
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                style={{
                                    padding: "8px 18px",
                                    fontSize: "14.5px",
                                    fontWeight: 500,
                                    color: "#4A5568",
                                    borderRadius: "8px",
                                    textDecoration: "none",
                                    transition: "all 0.2s ease",
                                    whiteSpace: "nowrap",
                                }}
                                onMouseEnter={(e) => {
                                    (e.target as HTMLElement).style.color = "#1E7FD8";
                                    (e.target as HTMLElement).style.backgroundColor = "#EBF4FF";
                                }}
                                onMouseLeave={(e) => {
                                    (e.target as HTMLElement).style.color = "#4A5568";
                                    (e.target as HTMLElement).style.backgroundColor = "transparent";
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </nav>

                    {/* ── CTA (right) ── */}
                    <div
                        style={{ display: "flex", alignItems: "center", gap: "16px", flexShrink: 0 }}
                        className="desktop-cta"
                    >
                        <a
                            href={`tel:${clinic.phone}`}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "6px",
                                fontSize: "13.5px",
                                fontWeight: 500,
                                color: "#64748B",
                                textDecoration: "none",
                                whiteSpace: "nowrap",
                                transition: "color 0.2s ease",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.color = "#1E7FD8";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.color = "#64748B";
                            }}
                        >
                            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
                                <path d="M6.62 10.79a15.05 15.05 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24 11.47 11.47 0 003.6.57 1 1 0 011 1v3.5a1 1 0 01-1 1A17 17 0 013 5a1 1 0 011-1h3.5a1 1 0 011 1 11.47 11.47 0 00.57 3.6 1 1 0 01-.25 1.01l-2.2 2.18z" />
                            </svg>
                            {clinic.phone}
                        </a>
                        <Link
                            href="#booking"
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                justifyContent: "center",
                                padding: "10px 22px",
                                backgroundColor: "#1E7FD8",
                                color: "#ffffff",
                                fontSize: "14px",
                                fontWeight: 600,
                                borderRadius: "10px",
                                textDecoration: "none",
                                whiteSpace: "nowrap",
                                transition: "all 0.25s ease",
                                boxShadow: "0 2px 8px rgba(30,127,216,0.25)",
                            }}
                            onMouseEnter={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = "#155FA0";
                                (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                                (e.currentTarget as HTMLElement).style.boxShadow = "0 6px 20px rgba(30,127,216,0.35)";
                            }}
                            onMouseLeave={(e) => {
                                (e.currentTarget as HTMLElement).style.backgroundColor = "#1E7FD8";
                                (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                                (e.currentTarget as HTMLElement).style.boxShadow = "0 2px 8px rgba(30,127,216,0.25)";
                            }}
                        >
                            Book Appointment
                        </Link>
                    </div>

                    {/* ── HAMBURGER (mobile only) ── */}
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle menu"
                        className="mobile-menu-btn"
                        style={{
                            display: "none", // shown via CSS
                            width: "40px",
                            height: "40px",
                            borderRadius: "8px",
                            border: "none",
                            backgroundColor: "transparent",
                            cursor: "pointer",
                            flexDirection: "column",
                            alignItems: "center",
                            justifyContent: "center",
                            gap: "5px",
                            padding: 0,
                        }}
                    >
                        {[0, 1, 2].map((i) => (
                            <span
                                key={i}
                                style={{
                                    display: "block",
                                    width: "22px",
                                    height: "2px",
                                    backgroundColor: "#1A1A2E",
                                    borderRadius: "2px",
                                    transition: "all 0.3s ease",
                                    transform:
                                        menuOpen
                                            ? i === 0
                                                ? "rotate(45deg) translate(5px, 5px)"
                                                : i === 1
                                                    ? "scaleX(0)"
                                                    : "rotate(-45deg) translate(5px, -5px)"
                                            : "none",
                                    opacity: menuOpen && i === 1 ? 0 : 1,
                                }}
                            />
                        ))}
                    </button>
                </div>

                {/* ─── Mobile dropdown ─── */}
                <div
                    style={{
                        overflow: "hidden",
                        maxHeight: menuOpen ? "400px" : "0",
                        opacity: menuOpen ? 1 : 0,
                        transition: "max-height 0.35s ease, opacity 0.25s ease",
                        borderTop: menuOpen ? "1px solid #E2E8F0" : "none",
                        backgroundColor: "#ffffff",
                    }}
                    className="mobile-menu"
                >
                    <div style={{ padding: "12px 24px 20px" }}>
                        {navLinks.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                onClick={closeMenu}
                                style={{
                                    display: "block",
                                    padding: "12px 16px",
                                    fontSize: "15px",
                                    fontWeight: 500,
                                    color: "#1A1A2E",
                                    borderRadius: "8px",
                                    textDecoration: "none",
                                    transition: "all 0.2s ease",
                                }}
                                onMouseEnter={(e) => {
                                    (e.target as HTMLElement).style.backgroundColor = "#EBF4FF";
                                    (e.target as HTMLElement).style.color = "#1E7FD8";
                                }}
                                onMouseLeave={(e) => {
                                    (e.target as HTMLElement).style.backgroundColor = "transparent";
                                    (e.target as HTMLElement).style.color = "#1A1A2E";
                                }}
                            >
                                {link.label}
                            </Link>
                        ))}
                        <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px solid #F1F5F9" }}>
                            <a
                                href={`tel:${clinic.phone}`}
                                onClick={closeMenu}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "8px",
                                    padding: "12px 16px",
                                    fontSize: "14px",
                                    fontWeight: 500,
                                    color: "#64748B",
                                    textDecoration: "none",
                                    borderRadius: "8px",
                                }}
                            >
                                📞 {clinic.phone}
                            </a>
                            <Link
                                href="#booking"
                                onClick={closeMenu}
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    padding: "12px 20px",
                                    marginTop: "8px",
                                    backgroundColor: "#1E7FD8",
                                    color: "#ffffff",
                                    fontSize: "14px",
                                    fontWeight: 600,
                                    borderRadius: "10px",
                                    textDecoration: "none",
                                }}
                            >
                                Book Appointment
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            {/* Responsive CSS */}
            <style>{`
        @media (min-width: 768px) {
          .desktop-nav {
            display: flex !important;
            align-items: center;
            gap: 4px;
            flex: 1;
            justify-content: center;
          }
          .desktop-cta {
            display: flex !important;
          }
          .mobile-menu-btn {
            display: none !important;
          }
          .mobile-menu {
            display: none !important;
          }
        }
        @media (max-width: 767px) {
          .desktop-nav { display: none !important; }
          .desktop-cta { display: none !important; }
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>

            {/* Spacer */}
            <div style={{ height: "72px" }} />
        </>
    );
}
