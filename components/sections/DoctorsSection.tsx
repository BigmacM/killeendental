"use client";

import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import { GraduationCap, Award, Heart } from "lucide-react";

const doctors = [
  {
    name: "Dr. Austin Woodfield",
    credentials: "DMD",
    title: "Lead Dentist",
    bio: "Dr. Woodfield brings compassionate, patient-first care to every appointment. With extensive training in restorative and cosmetic dentistry, he is committed to helping each patient achieve their healthiest, most confident smile.",
    highlights: [
      "Doctor of Dental Medicine (DMD)",
      "Advanced training in dental implants",
      "Certified Invisalign® provider",
      "Member, Orahh Care Dental Community",
    ],
    color: "var(--primary)",
    bgGradient: "linear-gradient(135deg, #1E3A52 0%, #2d5278 100%)",
    initials: "AW",
  },
  {
    name: "Dr. Hyatt",
    credentials: "DMD",
    title: "Associate Dentist",
    bio: "Dr. Hyatt is dedicated to providing thorough, gentle dental care with a focus on patient comfort and education. Her expertise spans preventative, cosmetic, and periodontal services.",
    highlights: [
      "Doctor of Dental Medicine (DMD)",
      "Specialist in periodontal therapy",
      "LANAP® laser certified",
      "Focus on anxiety-free dentistry",
    ],
    color: "var(--secondary-dark)",
    bgGradient: "linear-gradient(135deg, #3a5230 0%, #5a7a4a 100%)",
    initials: "DH",
  },
];

export default function DoctorsSection() {
  return (
    <section
      className="py-24 relative overflow-hidden"
      style={{ background: "var(--cream)" }}
    >
      {/* Background decoration */}
      <div
        className="absolute top-0 left-0 right-0 h-1"
        style={{
          background:
            "linear-gradient(90deg, var(--primary), var(--secondary), var(--primary))",
        }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <div
            className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
            style={{
              background: "rgba(167,195,141,0.15)",
              color: "var(--secondary-dark)",
            }}
          >
            Your Care Team
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5"
            style={{
              fontFamily: "var(--font-merriweather)",
              color: "var(--navy)",
            }}
          >
            Meet Our Doctors
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "var(--dark)" }}
          >
            Experienced, board-certified dental professionals who put your
            comfort and health first — every visit.
          </p>
        </AnimateIn>

        <StaggerParent className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {doctors.map((doc) => (
            <StaggerItem key={doc.name}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.25 }}
                className="rounded-3xl overflow-hidden shadow-lg"
              >
                {/* Header with avatar */}
                <div
                  className="relative px-8 pt-8 pb-16"
                  style={{ background: doc.bgGradient }}
                >
                  {/* Avatar circle */}
                  <div className="w-24 h-24 rounded-full flex items-center justify-center mb-5 border-4 border-white/20"
                    style={{ background: doc.color }}
                  >
                    <span
                      className="text-3xl font-black text-white"
                      style={{ fontFamily: "var(--font-merriweather)" }}
                    >
                      {doc.initials}
                    </span>
                  </div>
                  <h3
                    className="text-2xl font-bold text-white mb-1"
                    style={{ fontFamily: "var(--font-merriweather)" }}
                  >
                    {doc.name}, {doc.credentials}
                  </h3>
                  <div className="text-white/70 text-sm font-medium">
                    {doc.title}
                  </div>

                  {/* Decorative wave */}
                  <div className="absolute bottom-0 left-0 right-0">
                    <svg viewBox="0 0 400 40" fill="white" preserveAspectRatio="none" className="w-full h-10">
                      <path d="M0,20 C100,0 300,40 400,20 L400,40 L0,40 Z" />
                    </svg>
                  </div>
                </div>

                {/* Body */}
                <div className="bg-white px-8 py-7">
                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ color: "var(--dark)" }}
                  >
                    {doc.bio}
                  </p>

                  <div className="space-y-2.5">
                    {doc.highlights.map((h) => (
                      <div key={h} className="flex items-center gap-3">
                        <div
                          className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0"
                          style={{ background: `${doc.color}20` }}
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ background: doc.color }}
                          />
                        </div>
                        <span
                          className="text-sm font-medium"
                          style={{ color: "var(--navy)" }}
                        >
                          {h}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerParent>

        {/* Values row */}
        <AnimateIn className="mt-16" delay={0.2}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                title: "Patient-Centered",
                desc: "Your comfort and concerns guide every treatment decision we make.",
                color: "#e85d5d",
              },
              {
                icon: GraduationCap,
                title: "Continual Learning",
                desc: "Our team stays at the forefront of dental science and technology.",
                color: "var(--primary)",
              },
              {
                icon: Award,
                title: "Orahh Care Community",
                desc: "Proud members of a national network elevating dental standards.",
                color: "var(--secondary-dark)",
              },
            ].map((v) => {
              const Icon = v.icon;
              return (
                <div
                  key={v.title}
                  className="flex items-start gap-4 p-6 rounded-2xl"
                  style={{ background: "white", border: "1px solid var(--light)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${v.color}15` }}
                  >
                    <Icon size={20} style={{ color: v.color }} />
                  </div>
                  <div>
                    <div
                      className="font-bold text-sm mb-1"
                      style={{ color: "var(--navy)", fontFamily: "var(--font-merriweather)" }}
                    >
                      {v.title}
                    </div>
                    <div className="text-xs leading-relaxed" style={{ color: "var(--dark)" }}>
                      {v.desc}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
