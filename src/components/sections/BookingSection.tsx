"use client";

import { useState } from "react";
import { clinic } from "@/data/clinic";
import { services } from "@/data/services";

type FormState = {
    name: string;
    phone: string;
    email: string;
    service: string;
    date: string;
    time: string;
    message: string;
};

const timeSlots = [
    "9:00 AM", "9:30 AM", "10:00 AM", "10:30 AM",
    "11:00 AM", "11:30 AM", "12:00 PM",
    "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
    "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
    "6:00 PM", "6:30 PM", "7:00 PM",
];

const inputStyle = {
    width: "100%",
    padding: "13px 16px",
    fontSize: "14.5px",
    color: "#1A1A2E",
    backgroundColor: "#ffffff",
    borderWidth: "1.5px",
    borderStyle: "solid",
    borderColor: "#E2E8F0",
    borderRadius: "12px",
    outline: "none",
    transition: "border-color 0.2s ease, box-shadow 0.2s ease",
    fontFamily: "inherit",
    boxSizing: "border-box" as const,
};

const labelStyle = {
    display: "block",
    fontSize: "13px",
    fontWeight: 600,
    color: "#374151",
    marginBottom: "7px",
    letterSpacing: "0.01em",
};

export default function BookingSection() {
    const [form, setForm] = useState<FormState>({
        name: "", phone: "", email: "",
        service: "", date: "", time: "", message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const [focused, setFocused] = useState<string | null>(null);

    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
    ) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitted(true);
    };

    const getFocusStyle = (field: string) =>
        focused === field
            ? { ...inputStyle, borderColor: "#1E7FD8", boxShadow: "0 0 0 3px rgba(30,127,216,0.12)" }
            : inputStyle;

    return (
        <section
            id="booking"
            style={{
                background: "linear-gradient(160deg, #1A2E4A 0%, #1E3558 50%, #1A2E4A 100%)",
                padding: "96px 32px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Background decorations */}
            <div aria-hidden style={{
                position: "absolute", top: "-100px", right: "-100px",
                width: "400px", height: "400px", borderRadius: "50%",
                background: "radial-gradient(circle, rgba(30,127,216,0.15) 0%, transparent 70%)",
                pointerEvents: "none",
            }} />
            <div aria-hidden style={{
                position: "absolute", bottom: "-80px", left: "-80px",
                width: "320px", height: "320px", borderRadius: "50%",
                background: "radial-gradient(circle, rgba(15,169,110,0.1) 0%, transparent 70%)",
                pointerEvents: "none",
            }} />

            <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
                <div
                    style={{
                        display: "grid",
                        gridTemplateColumns: "1fr 1.5fr",
                        gap: "64px",
                        alignItems: "start",
                    }}
                    className="booking-grid"
                >
                    {/* ══════════ LEFT — Info panel ══════════ */}
                    <div style={{ color: "#ffffff" }}>
                        <span
                            style={{
                                display: "inline-flex",
                                alignItems: "center",
                                gap: "6px",
                                padding: "5px 16px",
                                backgroundColor: "rgba(30,127,216,0.25)",
                                color: "#93C5FD",
                                fontSize: "13px",
                                fontWeight: 600,
                                borderRadius: "999px",
                                border: "1px solid rgba(147,197,253,0.3)",
                                marginBottom: "20px",
                                letterSpacing: "0.03em",
                            }}
                        >
                            📅 Book Appointment
                        </span>

                        <h2
                            style={{
                                fontSize: "clamp(1.75rem, 3vw, 2.4rem)",
                                fontWeight: 800,
                                color: "#ffffff",
                                lineHeight: 1.2,
                                letterSpacing: "-0.4px",
                                margin: "0 0 16px",
                            }}
                        >
                            Book Your{" "}
                            <span style={{ color: "#60A5FA" }}>Free Consultation</span>{" "}
                            Today
                        </h2>
                        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: "15.5px", lineHeight: 1.8, margin: "0 0 40px" }}>
                            Take the first step towards your dream smile. Our team will confirm
                            your appointment within 2 hours.
                        </p>

                        {/* Info tiles */}
                        <div style={{ display: "flex", flexDirection: "column", gap: "16px", marginBottom: "40px" }}>
                            {[
                                { icon: "📞", label: "Call Us Directly", value: clinic.phone, href: `tel:${clinic.phone}` },
                                { icon: "💬", label: "WhatsApp Us", value: "Chat on WhatsApp", href: `https://wa.me/${clinic.whatsapp}` },
                                { icon: "🕐", label: "Clinic Hours", value: clinic.hours, href: null },
                                { icon: "📍", label: "Location", value: clinic.location, href: clinic.googleMapsUrl },
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    style={{
                                        display: "flex",
                                        alignItems: "flex-start",
                                        gap: "14px",
                                        padding: "16px 20px",
                                        backgroundColor: "rgba(255,255,255,0.07)",
                                        borderRadius: "14px",
                                        border: "1px solid rgba(255,255,255,0.1)",
                                        backdropFilter: "blur(8px)",
                                    }}
                                >
                                    <span style={{ fontSize: "22px", flexShrink: 0 }}>{item.icon}</span>
                                    <div>
                                        <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", fontWeight: 600, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                                            {item.label}
                                        </div>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                target={item.href.startsWith("http") ? "_blank" : undefined}
                                                rel="noopener noreferrer"
                                                style={{ fontSize: "14.5px", color: "#93C5FD", fontWeight: 500, marginTop: "3px", display: "block", textDecoration: "none" }}
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            <div style={{ fontSize: "14.5px", color: "rgba(255,255,255,0.85)", fontWeight: 500, marginTop: "3px" }}>{item.value}</div>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Trust note */}
                        <div style={{
                            display: "flex", alignItems: "center", gap: "10px",
                            padding: "14px 18px",
                            backgroundColor: "rgba(15,169,110,0.15)",
                            borderRadius: "12px",
                            border: "1px solid rgba(15,169,110,0.3)",
                        }}>
                            <span style={{ fontSize: "20px" }}>🔒</span>
                            <p style={{ fontSize: "13px", color: "rgba(255,255,255,0.75)", margin: 0, lineHeight: 1.6 }}>
                                Your information is <strong style={{ color: "#6EE7B7" }}>100% private</strong> and will never be shared. We&apos;ll only contact you to confirm your appointment.
                            </p>
                        </div>
                    </div>

                    {/* ══════════ RIGHT — Form ══════════ */}
                    <div
                        style={{
                            backgroundColor: "#ffffff",
                            borderRadius: "24px",
                            padding: "44px 40px",
                            boxShadow: "0 32px 80px rgba(0,0,0,0.2)",
                        }}
                    >
                        {submitted ? (
                            /* ── Success state ── */
                            <div style={{ textAlign: "center", padding: "32px 0" }}>
                                <div style={{ fontSize: "64px", marginBottom: "20px" }}>🎉</div>
                                <h3 style={{ fontSize: "24px", fontWeight: 800, color: "#1A1A2E", marginBottom: "12px" }}>
                                    Appointment Requested!
                                </h3>
                                <p style={{ fontSize: "15px", color: "#64748B", lineHeight: 1.7, marginBottom: "28px" }}>
                                    Thank you, <strong>{form.name}</strong>! Our team will call you on{" "}
                                    <strong>{form.phone}</strong> within 2 hours to confirm your appointment.
                                </p>
                                <div style={{
                                    padding: "16px 20px",
                                    backgroundColor: "#E8F9F3",
                                    borderRadius: "12px",
                                    border: "1px solid rgba(15,169,110,0.3)",
                                    marginBottom: "28px",
                                }}>
                                    <div style={{ fontSize: "13px", color: "#065F46", fontWeight: 600 }}>
                                        📋 Appointment Summary
                                    </div>
                                    <div style={{ fontSize: "14px", color: "#374151", marginTop: "8px", lineHeight: 1.8 }}>
                                        <strong>Service:</strong> {form.service}<br />
                                        <strong>Date:</strong> {form.date}<br />
                                        <strong>Time:</strong> {form.time}
                                    </div>
                                </div>
                                <button
                                    onClick={() => { setSubmitted(false); setForm({ name: "", phone: "", email: "", service: "", date: "", time: "", message: "" }); }}
                                    style={{
                                        padding: "11px 24px",
                                        backgroundColor: "#F1F5F9",
                                        color: "#64748B",
                                        fontSize: "14px",
                                        fontWeight: 600,
                                        borderRadius: "10px",
                                        border: "none",
                                        cursor: "pointer",
                                    }}
                                >
                                    Book Another
                                </button>
                            </div>
                        ) : (
                            /* ── Form ── */
                            <form onSubmit={handleSubmit} noValidate>
                                <h3 style={{ fontSize: "20px", fontWeight: 800, color: "#1A1A2E", margin: "0 0 8px" }}>
                                    Request an Appointment
                                </h3>
                                <p style={{ fontSize: "13.5px", color: "#64748B", margin: "0 0 28px" }}>
                                    Fill in your details below — it takes less than 60 seconds.
                                </p>

                                {/* Row 1 — Name + Phone */}
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="form-row">
                                    <div>
                                        <label style={labelStyle} htmlFor="name">Full Name *</label>
                                        <input
                                            id="name" name="name" type="text" required
                                            placeholder="e.g. Priya Sharma"
                                            value={form.name} onChange={handleChange}
                                            onFocus={() => setFocused("name")}
                                            onBlur={() => setFocused(null)}
                                            style={getFocusStyle("name")}
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle} htmlFor="phone">Phone Number *</label>
                                        <input
                                            id="phone" name="phone" type="tel" required
                                            placeholder="+91 98765 43210"
                                            value={form.phone} onChange={handleChange}
                                            onFocus={() => setFocused("phone")}
                                            onBlur={() => setFocused(null)}
                                            style={getFocusStyle("phone")}
                                        />
                                    </div>
                                </div>

                                {/* Row 2 — Email */}
                                <div style={{ marginBottom: "16px" }}>
                                    <label style={labelStyle} htmlFor="email">Email Address</label>
                                    <input
                                        id="email" name="email" type="email"
                                        placeholder="priya@example.com"
                                        value={form.email} onChange={handleChange}
                                        onFocus={() => setFocused("email")}
                                        onBlur={() => setFocused(null)}
                                        style={getFocusStyle("email")}
                                    />
                                </div>

                                {/* Row 3 — Service */}
                                <div style={{ marginBottom: "16px" }}>
                                    <label style={labelStyle} htmlFor="service">Treatment / Service *</label>
                                    <select
                                        id="service" name="service" required
                                        value={form.service} onChange={handleChange}
                                        onFocus={() => setFocused("service")}
                                        onBlur={() => setFocused(null)}
                                        style={{ ...getFocusStyle("service"), cursor: "pointer" }}
                                    >
                                        <option value="">Select a service...</option>
                                        {services.map((s) => (
                                            <option key={s.id} value={s.title}>{s.title}</option>
                                        ))}
                                        <option value="General Consultation">General Consultation</option>
                                        <option value="Other">Other / Not Sure Yet</option>
                                    </select>
                                </div>

                                {/* Row 4 — Date + Time */}
                                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px", marginBottom: "16px" }} className="form-row">
                                    <div>
                                        <label style={labelStyle} htmlFor="date">Preferred Date *</label>
                                        <input
                                            id="date" name="date" type="date" required
                                            value={form.date} onChange={handleChange}
                                            onFocus={() => setFocused("date")}
                                            onBlur={() => setFocused(null)}
                                            style={getFocusStyle("date")}
                                            min={new Date().toISOString().split("T")[0]}
                                        />
                                    </div>
                                    <div>
                                        <label style={labelStyle} htmlFor="time">Preferred Time *</label>
                                        <select
                                            id="time" name="time" required
                                            value={form.time} onChange={handleChange}
                                            onFocus={() => setFocused("time")}
                                            onBlur={() => setFocused(null)}
                                            style={{ ...getFocusStyle("time"), cursor: "pointer" }}
                                        >
                                            <option value="">Select time slot...</option>
                                            {timeSlots.map((t) => (
                                                <option key={t} value={t}>{t}</option>
                                            ))}
                                        </select>
                                    </div>
                                </div>

                                {/* Row 5 — Message */}
                                <div style={{ marginBottom: "24px" }}>
                                    <label style={labelStyle} htmlFor="message">Additional Notes</label>
                                    <textarea
                                        id="message" name="message"
                                        placeholder="Any specific concerns, allergies, or questions you'd like us to know..."
                                        rows={3}
                                        value={form.message} onChange={handleChange}
                                        onFocus={() => setFocused("message")}
                                        onBlur={() => setFocused(null)}
                                        style={{ ...getFocusStyle("message"), resize: "vertical", minHeight: "90px" }}
                                    />
                                </div>

                                {/* Submit */}
                                <button
                                    type="submit"
                                    style={{
                                        width: "100%",
                                        padding: "15px 24px",
                                        backgroundColor: "#1E7FD8",
                                        color: "#ffffff",
                                        fontSize: "15.5px",
                                        fontWeight: 700,
                                        borderRadius: "12px",
                                        border: "none",
                                        cursor: "pointer",
                                        transition: "all 0.25s ease",
                                        boxShadow: "0 6px 20px rgba(30,127,216,0.35)",
                                        display: "flex",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        gap: "8px",
                                    }}
                                    onMouseEnter={(e) => {
                                        (e.currentTarget as HTMLElement).style.backgroundColor = "#155FA0";
                                        (e.currentTarget as HTMLElement).style.transform = "translateY(-1px)";
                                    }}
                                    onMouseLeave={(e) => {
                                        (e.currentTarget as HTMLElement).style.backgroundColor = "#1E7FD8";
                                        (e.currentTarget as HTMLElement).style.transform = "translateY(0)";
                                    }}
                                >
                                    📅 Confirm Appointment Request
                                </button>

                                <p style={{ fontSize: "12px", color: "#94A3B8", textAlign: "center", marginTop: "14px" }}>
                                    ✅ Free consultation · No prepayment required · We&apos;ll call to confirm
                                </p>
                            </form>
                        )}
                    </div>
                </div>
            </div>

            {/* Responsive */}
            <style>{`
        @media (max-width: 960px) {
          .booking-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 580px) {
          .form-row { grid-template-columns: 1fr !important; }
        }
      `}</style>
        </section>
    );
}
