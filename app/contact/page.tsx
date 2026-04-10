"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import { Phone, MapPin, Clock, Send, CheckCircle } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    message: "",
    preferredTime: "",
    isNewPatient: "yes",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In production, wire this to your form backend (Resend, Formspree, etc.)
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "var(--navy)" }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimateIn>
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{ background: "rgba(167,195,141,0.2)", color: "#A7C38D" }}
            >
              Get In Touch
            </div>
            <h1
              className="text-5xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Contact Us
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto">
              Have a question? Ready to book? We'd love to hear from you.
              Our team typically responds within one business day.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="white" preserveAspectRatio="none" className="w-full h-14">
            <path d="M0,30 C360,0 1080,60 1440,30 L1440,50 L0,50 Z" />
          </svg>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2">
            <AnimateIn direction="left">
              <h2
                className="text-2xl font-bold mb-8"
                style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
              >
                Office Information
              </h2>

              <div className="space-y-7">
                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(102,154,197,0.1)" }}
                  >
                    <Phone size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold mb-1" style={{ color: "var(--primary)" }}>
                      Phone
                    </div>
                    <a href="tel:+12545194700" className="text-xl font-bold hover:underline" style={{ color: "var(--navy)" }}>
                      (254) 519-4700
                    </a>
                    <div className="text-xs mt-1" style={{ color: "var(--dark)" }}>Call or text us</div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(102,154,197,0.1)" }}
                  >
                    <MapPin size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold mb-1" style={{ color: "var(--primary)" }}>
                      Address
                    </div>
                    <a
                      href="https://maps.google.com/?q=1405+E+Elms+Rd+Killeen+TX+76542"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold hover:underline"
                      style={{ color: "var(--navy)" }}
                    >
                      1405 E Elms Rd<br />Killeen, TX 76542
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(102,154,197,0.1)" }}
                  >
                    <Clock size={20} style={{ color: "var(--primary)" }} />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider font-semibold mb-1" style={{ color: "var(--primary)" }}>
                      Office Hours
                    </div>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between gap-6">
                        <span style={{ color: "var(--navy)" }} className="font-semibold">Monday – Friday</span>
                        <span style={{ color: "var(--dark)" }}>8:00 AM – 5:00 PM</span>
                      </div>
                      <div className="flex justify-between gap-6">
                        <span style={{ color: "var(--navy)" }} className="font-semibold">Saturday</span>
                        <span style={{ color: "var(--dark)" }}>Closed</span>
                      </div>
                      <div className="flex justify-between gap-6">
                        <span style={{ color: "var(--navy)" }} className="font-semibold">Sunday</span>
                        <span style={{ color: "var(--dark)" }}>Closed</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Map */}
              <div className="mt-8 rounded-2xl overflow-hidden shadow-md">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d-97.7084!3d31.1171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864f27c7e0000001%3A0x1!2s1405+E+Elms+Rd%2C+Killeen%2C+TX+76542!5e0!3m2!1sen!2sus!4v1"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Office Location"
                />
              </div>
            </AnimateIn>
          </div>

          {/* Form */}
          <div id="appointment" className="lg:col-span-3 scroll-mt-24">
            <AnimateIn direction="right" delay={0.1}>
              <div
                className="rounded-3xl p-8"
                style={{ background: "var(--cream)", border: "1px solid var(--light)" }}
              >
                <h2
                  className="text-2xl font-bold mb-2"
                  style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                >
                  Request an Appointment
                </h2>
                <p className="text-sm mb-7" style={{ color: "var(--dark)" }}>
                  Fill out the form below and we'll get back to you within one business day
                  to confirm your appointment.
                </p>

                {submitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-12"
                  >
                    <CheckCircle
                      size={56}
                      className="mx-auto mb-4"
                      style={{ color: "var(--secondary-dark)" }}
                    />
                    <h3
                      className="text-2xl font-bold mb-3"
                      style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                    >
                      Request Received!
                    </h3>
                    <p className="text-base" style={{ color: "var(--dark)" }}>
                      Thank you, {form.name}! We'll contact you at{" "}
                      <strong>{form.phone || form.email}</strong> within one business day to
                      confirm your appointment.
                    </p>
                    <p className="mt-4 text-sm" style={{ color: "var(--dark)" }}>
                      For urgent needs, call us directly:{" "}
                      <a href="tel:+12545194700" className="font-bold hover:underline" style={{ color: "var(--primary)" }}>
                        (254) 519-4700
                      </a>
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2"
                          style={{
                            background: "white",
                            borderColor: "var(--light)",
                            color: "var(--navy)",
                          }}
                          placeholder="Jane Smith"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                          Phone Number *
                        </label>
                        <input
                          required
                          type="tel"
                          value={form.phone}
                          onChange={(e) => setForm({ ...form, phone: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2"
                          style={{
                            background: "white",
                            borderColor: "var(--light)",
                            color: "var(--navy)",
                          }}
                          placeholder="(254) 555-0100"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                        Email Address
                      </label>
                      <input
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2"
                        style={{
                          background: "white",
                          borderColor: "var(--light)",
                          color: "var(--navy)",
                        }}
                        placeholder="jane@email.com"
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                          Service Needed
                        </label>
                        <select
                          value={form.service}
                          onChange={(e) => setForm({ ...form, service: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2"
                          style={{
                            background: "white",
                            borderColor: "var(--light)",
                            color: "var(--navy)",
                          }}
                        >
                          <option value="">Select a service...</option>
                          <option>Routine Cleaning & Checkup</option>
                          <option>Dental Implants</option>
                          <option>Cosmetic / Whitening</option>
                          <option>Invisalign®</option>
                          <option>Emergency Care</option>
                          <option>Oral Cancer Screening</option>
                          <option>Root Canal</option>
                          <option>Periodontal Treatment</option>
                          <option>Other / Not Sure</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                          Preferred Time
                        </label>
                        <select
                          value={form.preferredTime}
                          onChange={(e) => setForm({ ...form, preferredTime: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2"
                          style={{
                            background: "white",
                            borderColor: "var(--light)",
                            color: "var(--navy)",
                          }}
                        >
                          <option value="">Any time</option>
                          <option>Morning (8am–12pm)</option>
                          <option>Afternoon (12pm–3pm)</option>
                          <option>Late Afternoon (3pm–5pm)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide mb-2" style={{ color: "var(--navy)" }}>
                        New Patient?
                      </label>
                      <div className="flex gap-4">
                        {["yes", "no"].map((v) => (
                          <label key={v} className="flex items-center gap-2 cursor-pointer">
                            <input
                              type="radio"
                              name="isNewPatient"
                              value={v}
                              checked={form.isNewPatient === v}
                              onChange={() => setForm({ ...form, isNewPatient: v })}
                              className="w-4 h-4"
                              style={{ accentColor: "var(--primary)" }}
                            />
                            <span className="text-sm capitalize" style={{ color: "var(--navy)" }}>
                              {v === "yes" ? "Yes, I'm a new patient" : "No, I'm an existing patient"}
                            </span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                        Additional Notes
                      </label>
                      <textarea
                        rows={3}
                        value={form.message}
                        onChange={(e) => setForm({ ...form, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 resize-none"
                        style={{
                          background: "white",
                          borderColor: "var(--light)",
                          color: "var(--navy)",
                        }}
                        placeholder="Any specific concerns, insurance questions, or other notes..."
                      />
                    </div>

                    <p className="text-xs" style={{ color: "var(--dark)" }}>
                      By submitting this form, you agree to be contacted by our office
                      regarding your appointment request. Your information is kept private
                      and never shared with third parties.
                    </p>

                    <button
                      type="submit"
                      className="w-full py-4 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                      style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-dark))" }}
                    >
                      <Send size={16} />
                      Request Appointment
                    </button>
                  </form>
                )}
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>
    </>
  );
}
