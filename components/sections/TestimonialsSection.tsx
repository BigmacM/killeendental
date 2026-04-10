"use client";

import { motion } from "framer-motion";
import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Maria T.",
    text: "The whole team was incredibly welcoming and professional. Dr. Woodfield took time to explain every step and made sure I was comfortable throughout my entire treatment. Best dental experience I've had in Killeen.",
    rating: 5,
    service: "Dental Implants",
  },
  {
    name: "James R.",
    text: "I was nervous about my first visit, but the staff made me feel at ease immediately. The office is modern, clean, and the technology they use is impressive. My teeth look and feel amazing after my cosmetic work.",
    rating: 5,
    service: "Smile Makeover",
  },
  {
    name: "Shanice K.",
    text: "Dr. Hyatt is phenomenal. She caught gum disease early during a routine checkup and got me on a treatment plan right away. Six months later my gums are healthy. So grateful for this team.",
    rating: 5,
    service: "Periodontal Therapy",
  },
  {
    name: "David M.",
    text: "Brought my whole family here after moving to Killeen. They see adults and kids with the same level of care and patience. Scheduling was easy and they worked around our busy schedules.",
    rating: 5,
    service: "Family Dental Care",
  },
  {
    name: "Priya L.",
    text: "The Invisalign treatment was smooth from start to finish. Dr. Woodfield checked in regularly and made adjustments when needed. My results were better than I expected — I'm so happy with my smile.",
    rating: 5,
    service: "Invisalign®",
  },
  {
    name: "Robert A.",
    text: "Had an emergency on a Friday morning and they got me in within the hour. No judgment, just quick and effective care. They removed a cracked molar painlessly and had me on my way. Excellent emergency care.",
    rating: 5,
    service: "Emergency Care",
  },
];

export default function TestimonialsSection() {
  return (
    <section
      className="py-24 overflow-hidden relative"
      style={{ background: "var(--navy)" }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
        <svg viewBox="0 0 200 200" fill="none">
          <circle cx="100" cy="100" r="90" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="70" stroke="white" strokeWidth="0.5" />
          <circle cx="100" cy="100" r="50" stroke="white" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <div
            className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
            style={{
              background: "rgba(167,195,141,0.2)",
              color: "#A7C38D",
            }}
          >
            Patient Reviews
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5 text-white"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            What Our Patients Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={20} fill="#F59E0B" stroke="none" />
            ))}
          </div>
          <p style={{ color: "var(--light)" }} className="text-sm">
            5.0 average rating · Hundreds of satisfied patients in Killeen & surrounding areas
          </p>
        </AnimateIn>

        <StaggerParent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <StaggerItem key={i}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="rounded-2xl p-6 h-full flex flex-col"
                style={{
                  background: "rgba(255,255,255,0.06)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(10px)",
                }}
              >
                <Quote
                  size={24}
                  className="mb-4 flex-shrink-0"
                  style={{ color: "var(--primary-light)" }}
                />
                <p
                  className="text-sm leading-relaxed flex-1 mb-5"
                  style={{ color: "rgba(255,255,255,0.8)" }}
                >
                  "{t.text}"
                </p>
                <div className="flex items-center justify-between mt-auto">
                  <div>
                    <div className="font-semibold text-white text-sm">
                      {t.name}
                    </div>
                    <div
                      className="text-xs mt-0.5"
                      style={{ color: "var(--secondary)" }}
                    >
                      {t.service}
                    </div>
                  </div>
                  <div className="flex gap-0.5">
                    {[...Array(t.rating)].map((_, s) => (
                      <Star key={s} size={12} fill="#F59E0B" stroke="none" />
                    ))}
                  </div>
                </div>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerParent>
      </div>
    </section>
  );
}
