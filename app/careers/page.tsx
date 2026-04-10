"use client";

import { useState } from "react";
import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import { Briefcase, Heart, TrendingUp, Users, Send, CheckCircle } from "lucide-react";

const perks = [
  { icon: Heart, title: "Health Benefits", desc: "Comprehensive health, dental, and vision coverage." },
  { icon: TrendingUp, title: "Growth Opportunities", desc: "Continuing education support and career development programs." },
  { icon: Users, title: "Team Culture", desc: "A supportive, collaborative environment where everyone is valued." },
  { icon: Briefcase, title: "Competitive Pay", desc: "Market-rate compensation with performance incentives." },
];

const openings = [
  {
    title: "Registered Dental Hygienist",
    type: "Full-Time",
    description: "We're looking for a compassionate, skilled RDH to join our preventative care team. Experience with Dentrix software preferred.",
    requirements: ["Texas RDH license in good standing", "CPR/BLS certification", "1+ years clinical experience preferred", "Strong patient communication skills"],
  },
  {
    title: "Dental Assistant",
    type: "Full-Time",
    description: "Support our doctors in delivering exceptional patient care. Experience with 4-handed dentistry and digital X-rays is a plus.",
    requirements: ["Certified Dental Assistant (CDA) or equivalent preferred", "Texas Radiation Safety Certificate", "Experience with dental software", "Positive, patient-focused attitude"],
  },
  {
    title: "Front Desk / Patient Coordinator",
    type: "Full-Time",
    description: "Be the first and last impression for our patients. Manage scheduling, insurance verification, and create a welcoming office environment.",
    requirements: ["2+ years dental front desk experience", "Knowledge of dental insurance billing", "Proficiency with Dentrix or similar", "Excellent communication and organizational skills"],
  },
];

export default function CareersPage() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedRole, setSelectedRole] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", role: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "var(--navy)" }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimateIn>
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{ background: "rgba(167,195,141,0.2)", color: "#A7C38D" }}
            >
              Join Our Team
            </div>
            <h1
              className="text-5xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Careers at Killeen Dental
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto">
              We're always looking for passionate dental professionals who share our
              commitment to exceptional patient care. Come grow with us.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="white" preserveAspectRatio="none" className="w-full h-14">
            <path d="M0,30 C360,0 1080,60 1440,30 L1440,50 L0,50 Z" />
          </svg>
        </div>
      </section>

      {/* Perks */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <AnimateIn className="text-center mb-12">
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              Why Work With Us
            </h2>
          </AnimateIn>
          <StaggerParent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {perks.map((perk) => {
              const Icon = perk.icon;
              return (
                <StaggerItem key={perk.title}>
                  <div
                    className="text-center p-6 rounded-2xl h-full"
                    style={{ background: "var(--cream)", border: "1px solid var(--light)" }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4"
                      style={{ background: "rgba(102,154,197,0.12)" }}
                    >
                      <Icon size={22} style={{ color: "var(--primary)" }} />
                    </div>
                    <h3
                      className="font-bold mb-2"
                      style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                    >
                      {perk.title}
                    </h3>
                    <p className="text-sm" style={{ color: "var(--dark)" }}>
                      {perk.desc}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerParent>
        </div>
      </section>

      {/* Open positions */}
      <section className="py-16" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <AnimateIn className="mb-12">
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              Open Positions
            </h2>
          </AnimateIn>
          <StaggerParent className="space-y-5">
            {openings.map((job) => (
              <StaggerItem key={job.title}>
                <div
                  className="rounded-2xl p-7"
                  style={{ background: "white", border: "1px solid var(--light)" }}
                >
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div>
                      <h3
                        className="text-xl font-bold"
                        style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                      >
                        {job.title}
                      </h3>
                      <span
                        className="inline-block mt-1 px-3 py-0.5 rounded-full text-xs font-semibold"
                        style={{ background: "rgba(102,154,197,0.12)", color: "var(--primary-dark)" }}
                      >
                        {job.type}
                      </span>
                    </div>
                    <button
                      onClick={() => setSelectedRole(job.title)}
                      className="flex-shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-md"
                      style={{ background: "var(--primary)" }}
                    >
                      Apply
                    </button>
                  </div>
                  <p className="text-sm leading-relaxed mb-4" style={{ color: "var(--dark)" }}>
                    {job.description}
                  </p>
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider mb-2" style={{ color: "var(--primary)" }}>
                      Requirements
                    </div>
                    <ul className="space-y-1.5">
                      {job.requirements.map((r) => (
                        <li key={r} className="flex items-center gap-2 text-sm" style={{ color: "var(--dark)" }}>
                          <CheckCircle size={13} style={{ color: "var(--secondary-dark)", flexShrink: 0 }} />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* Application form */}
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-6">
          <AnimateIn>
            <h2
              className="text-3xl font-bold mb-3"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              Apply Now
            </h2>
            <p className="text-base mb-8" style={{ color: "var(--dark)" }}>
              Don't see your role listed? We're always open to exceptional candidates.
              Send us your information and we'll be in touch.
            </p>

            {submitted ? (
              <div className="text-center py-12">
                <CheckCircle size={56} className="mx-auto mb-4" style={{ color: "var(--secondary-dark)" }} />
                <h3
                  className="text-2xl font-bold mb-3"
                  style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                >
                  Application Submitted!
                </h3>
                <p style={{ color: "var(--dark)" }}>
                  Thank you, {form.name}! We'll review your application and reach out within 5 business days.
                </p>
              </div>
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
                      className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none"
                      style={{ background: "var(--cream)", borderColor: "var(--light)", color: "var(--navy)" }}
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                      Phone *
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none"
                      style={{ background: "var(--cream)", borderColor: "var(--light)", color: "var(--navy)" }}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                    Email *
                  </label>
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none"
                    style={{ background: "var(--cream)", borderColor: "var(--light)", color: "var(--navy)" }}
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                    Position Applying For
                  </label>
                  <select
                    value={selectedRole || form.role}
                    onChange={(e) => { setSelectedRole(e.target.value); setForm({ ...form, role: e.target.value }); }}
                    className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none"
                    style={{ background: "var(--cream)", borderColor: "var(--light)", color: "var(--navy)" }}
                  >
                    <option value="">Select position...</option>
                    {openings.map((j) => <option key={j.title}>{j.title}</option>)}
                    <option>Other / General Application</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wide mb-1.5" style={{ color: "var(--navy)" }}>
                    Tell Us About Yourself
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Brief intro, relevant experience, why you'd be a great fit..."
                    className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none resize-none"
                    style={{ background: "var(--cream)", borderColor: "var(--light)", color: "var(--navy)" }}
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 hover:shadow-lg hover:-translate-y-0.5 transition-all"
                  style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-dark))" }}
                >
                  <Send size={16} />
                  Submit Application
                </button>
              </form>
            )}
          </AnimateIn>
        </div>
      </section>
    </>
  );
}
