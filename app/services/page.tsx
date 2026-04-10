"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import { ChevronDown, Phone, ArrowRight } from "lucide-react";
import type { Metadata } from "next";

const categories = [
  {
    id: "preventative",
    title: "Preventative & Diagnostic",
    color: "#669AC5",
    bg: "rgba(102,154,197,0.07)",
    description:
      "Preventative care is the foundation of a healthy mouth. Our thorough exams and cleanings catch problems early — saving you pain, time, and money.",
    services: [
      {
        name: "Dental Cleanings & Checkups",
        desc: "Professional cleanings and comprehensive oral health evaluations performed twice yearly to maintain optimal dental health.",
      },
      {
        name: "Comprehensive Exams",
        desc: "Full oral examination including gum health assessment, bite evaluation, and screening for signs of disease.",
      },
      {
        name: "Digital X-Rays",
        desc: "Low-radiation digital radiographs that give us a complete view of your teeth, roots, and jaw structure.",
      },
      {
        name: "Fluoride Treatments",
        desc: "In-office fluoride application to strengthen enamel and protect against decay — recommended for all ages.",
      },
      {
        name: "Dental Sealants",
        desc: "Thin protective coatings applied to the chewing surfaces of molars to prevent cavities in hard-to-reach grooves.",
      },
      {
        name: "Intraoral Camera",
        desc: "High-definition camera lets you see exactly what we see — giving you a clear picture of your oral health.",
      },
      {
        name: "Oral Cancer Screening",
        desc: "Early detection screening using advanced AI-assisted diagnostics. Early detection dramatically improves outcomes.",
        link: "/services/oral-cancer-screening",
      },
    ],
  },
  {
    id: "cosmetic",
    title: "Cosmetic Dentistry",
    color: "#A7C38D",
    bg: "rgba(167,195,141,0.08)",
    description:
      "A confident smile changes everything. We offer a full menu of aesthetic treatments to help you look and feel your best.",
    services: [
      {
        name: "Teeth Whitening",
        desc: "Professional-grade in-office and take-home whitening systems that deliver dramatic, lasting results safely.",
      },
      {
        name: "Porcelain Veneers",
        desc: "Thin ceramic shells custom-crafted to cover chips, stains, gaps, or misshapen teeth for a flawless smile.",
      },
      {
        name: "Tooth Bonding",
        desc: "Tooth-colored composite resin sculpted to repair chips, close gaps, or reshape teeth in a single visit.",
      },
      {
        name: "Cosmetic Contouring",
        desc: "Gentle reshaping of tooth edges or surfaces to create a more balanced, symmetrical smile.",
      },
      {
        name: "Smile Makeovers",
        desc: "Customized treatment plans combining multiple cosmetic procedures for a complete transformation of your smile.",
      },
      {
        name: "Invisalign® Treatment",
        desc: "Clear, removable aligners that straighten teeth discreetly. Certified Invisalign® provider with proven results.",
      },
    ],
  },
  {
    id: "restorative",
    title: "Restorative Dentistry",
    color: "#4a7eab",
    bg: "rgba(74,126,171,0.07)",
    description:
      "When teeth are damaged or diseased, we restore them to full function and natural appearance using the latest materials and techniques.",
    services: [
      {
        name: "Tooth-Colored Fillings",
        desc: "Composite resin fillings that match your natural tooth color — strong, durable, and virtually invisible.",
      },
      {
        name: "Dental Crowns",
        desc: "Custom-made porcelain or ceramic caps that encase damaged or weakened teeth, restoring strength and appearance.",
      },
      {
        name: "Dental Bridges",
        desc: "Fixed restorations that span a gap left by one or more missing teeth, anchored to adjacent natural teeth.",
      },
      {
        name: "Root Canal Treatment",
        desc: "Comfortable, effective treatment to remove infected pulp, relieve pain, and save your natural tooth.",
      },
      {
        name: "Cracked Tooth Repair",
        desc: "Diagnosis and treatment of cracked teeth using bonding, crowns, or other methods to prevent further damage.",
      },
      {
        name: "Dentures",
        desc: "Complete or partial removable dentures custom-fitted for comfort, function, and a natural look.",
      },
    ],
  },
  {
    id: "implants",
    title: "Dental Implants",
    color: "#8aab6f",
    bg: "rgba(138,171,111,0.07)",
    description:
      "Dental implants are the gold standard for replacing missing teeth — providing a permanent, natural-looking solution that preserves your jawbone.",
    services: [
      {
        name: "Single Tooth Implants",
        desc: "A titanium post placed in the jawbone with a custom crown on top — looks, feels, and functions like a natural tooth.",
      },
      {
        name: "Implant-Supported Dentures",
        desc: "Dentures anchored to implants for superior stability, comfort, and chewing ability compared to traditional dentures.",
      },
      {
        name: "Esteem Full Arch Implants",
        desc: "Full-arch implant restoration that replaces an entire row of teeth with a fixed, permanent solution.",
      },
      {
        name: "Bone Grafting",
        desc: "Bone volume restoration for patients with insufficient jawbone density to support implants.",
      },
      {
        name: "Sinus Augmentation",
        desc: "Specialized procedure to add bone to the upper jaw in the area of the molars and premolars for implant placement.",
      },
      {
        name: "Socket Preservation",
        desc: "After a tooth extraction, we preserve the bone socket to maintain volume and prepare for future implant placement.",
      },
    ],
  },
  {
    id: "periodontal",
    title: "Periodontal / Gum Care",
    color: "#669AC5",
    bg: "rgba(102,154,197,0.07)",
    description:
      "Gum disease is the leading cause of tooth loss. We offer cutting-edge, minimally invasive treatments to halt disease and restore gum health.",
    services: [
      {
        name: "Gum Disease Treatment",
        desc: "Comprehensive diagnosis and treatment of gingivitis and periodontitis using evidence-based protocols.",
      },
      {
        name: "Scaling & Root Planing",
        desc: "Deep cleaning below the gumline to remove tartar, bacteria, and infected tissue — the first-line treatment for gum disease.",
      },
      {
        name: "LANAP® Laser Therapy",
        desc: "FDA-cleared laser procedure that removes diseased tissue without cutting, with faster healing and less discomfort.",
      },
      {
        name: "Laser Assisted Periodontal Therapy (LAPT)",
        desc: "Targeted laser energy to kill bacteria and stimulate new tissue attachment in periodontal pockets.",
      },
      {
        name: "Periodontal Pocket Reduction",
        desc: "Surgical or laser-based procedures to reduce the depth of periodontal pockets and prevent disease recurrence.",
      },
    ],
  },
  {
    id: "surgery",
    title: "Oral Surgery",
    color: "#50545D",
    bg: "rgba(80,84,93,0.06)",
    description:
      "From simple extractions to complex surgical cases, our team handles oral surgery with precision and care to minimize discomfort and speed recovery.",
    services: [
      {
        name: "Tooth Extractions",
        desc: "Gentle, efficient removal of damaged, infected, or crowded teeth with a focus on minimizing discomfort.",
      },
      {
        name: "Wisdom Tooth Removal",
        desc: "Surgical removal of impacted or problematic third molars — often the most efficient solution to prevent future complications.",
      },
      {
        name: "Frenectomy",
        desc: "Removal of the frenum (tissue attachment) that restricts tongue or lip movement, causing speech or dental issues.",
      },
    ],
  },
  {
    id: "emergency",
    title: "Emergency & Specialized Care",
    color: "#cc6b5a",
    bg: "rgba(204,107,90,0.07)",
    description:
      "Dental emergencies don't wait. We prioritize same-day appointments for urgent situations and offer specialized services for complex needs.",
    services: [
      {
        name: "Emergency Dental Care",
        desc: "Same-day or next-day appointments for toothaches, broken teeth, lost fillings, abscesses, and other urgent situations.",
      },
      {
        name: "Oral Trauma Treatment",
        desc: "Immediate care for teeth and soft tissues injured from accidents, sports, or other trauma.",
      },
      {
        name: "TMJ / TMD Treatment",
        desc: "Diagnosis and management of temporomandibular joint disorders — relieving jaw pain, headaches, and clicking.",
      },
      {
        name: "Sedation Dentistry",
        desc: "Safe and effective sedation options for anxious patients or complex procedures — relax comfortably through your treatment.",
      },
      {
        name: "Tooth Sensitivity Solutions",
        desc: "Comprehensive evaluation and treatment of tooth sensitivity using desensitizing agents, sealants, and restorations.",
      },
    ],
  },
];

function ServiceCategory({ cat }: { cat: (typeof categories)[0] }) {
  const [open, setOpen] = useState(false);

  return (
    <div
      id={cat.id}
      className="rounded-2xl border overflow-hidden scroll-mt-24"
      style={{ borderColor: "rgba(0,0,0,0.07)", background: cat.bg }}
    >
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between p-6 text-left"
      >
        <div className="flex items-center gap-4">
          <div
            className="w-3 h-10 rounded-full"
            style={{ background: cat.color }}
          />
          <div>
            <h3
              className="text-xl font-bold"
              style={{
                fontFamily: "var(--font-merriweather)",
                color: "var(--navy)",
              }}
            >
              {cat.title}
            </h3>
            <span className="text-sm" style={{ color: "var(--dark)" }}>
              {cat.services.length} services
            </span>
          </div>
        </div>
        <motion.div animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }}>
          <ChevronDown size={22} style={{ color: cat.color }} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <div className="px-6 pb-6">
              <p
                className="text-sm leading-relaxed mb-6 pl-7"
                style={{ color: "var(--dark)" }}
              >
                {cat.description}
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {cat.services.map((s) => (
                  <div
                    key={s.name}
                    className="bg-white rounded-xl p-4 border"
                    style={{ borderColor: "rgba(0,0,0,0.06)" }}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4
                        className="font-semibold text-sm"
                        style={{ color: "var(--navy)" }}
                      >
                        {s.name}
                      </h4>
                      {s.link && (
                        <Link
                          href={s.link}
                          className="text-xs font-semibold flex items-center gap-1 hover:underline"
                          style={{ color: cat.color }}
                        >
                          Learn more <ArrowRight size={11} />
                        </Link>
                      )}
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "var(--dark)" }}>
                      {s.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "var(--navy)" }}
      >
        <div className="absolute inset-0 opacity-10">
          <div
            className="absolute top-0 right-0 w-96 h-96 rounded-full"
            style={{
              background: "radial-gradient(circle, var(--primary) 0%, transparent 70%)",
            }}
          />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6"
              style={{ background: "rgba(167,195,141,0.2)", color: "#A7C38D" }}
            >
              Comprehensive Dentistry
            </div>
            <h1
              className="text-5xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Our Services
            </h1>
            <p className="text-lg text-white/75 max-w-2xl mx-auto mb-8">
              From routine cleanings to full-arch implants — Killeen Dental Health
              Center offers over 40 dental services under one roof, all delivered by
              experienced, caring doctors.
            </p>
            <a
              href="tel:+12545194700"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-sm transition-all hover:shadow-xl"
              style={{ background: "var(--primary)", color: "white" }}
            >
              <Phone size={16} />
              Call to Schedule: (254) 519-4700
            </a>
          </motion.div>
        </div>
        {/* Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" preserveAspectRatio="none" className="w-full h-14">
            <path d="M0,30 C360,0 1080,60 1440,30 L1440,50 L0,50 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Services accordion */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <AnimateIn className="mb-10 text-center">
            <p style={{ color: "var(--dark)" }} className="text-base">
              Click any category to explore — or{" "}
              <a href="tel:+12545194700" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>
                call us
              </a>{" "}
              to discuss which treatment is right for you.
            </p>
          </AnimateIn>

          <StaggerParent className="space-y-4">
            {categories.map((cat) => (
              <StaggerItem key={cat.id}>
                <ServiceCategory cat={cat} />
              </StaggerItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* CTA strip */}
      <section
        className="py-16 text-center"
        style={{ background: "var(--cream)" }}
      >
        <AnimateIn>
          <h2
            className="text-3xl font-bold mb-4"
            style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
          >
            Ready to Get Started?
          </h2>
          <p className="text-base mb-8" style={{ color: "var(--dark)" }}>
            Call us or book online — new patient appointments available now.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact#appointment"
              className="px-8 py-4 rounded-2xl text-white font-semibold hover:shadow-xl hover:-translate-y-0.5 transition-all"
              style={{ background: "var(--primary)" }}
            >
              Book an Appointment
            </Link>
            <a
              href="tel:+12545194700"
              className="px-8 py-4 rounded-2xl font-semibold border-2 hover:bg-white transition-all flex items-center gap-2"
              style={{ color: "var(--navy)", borderColor: "var(--primary)" }}
            >
              <Phone size={16} style={{ color: "var(--primary)" }} />
              (254) 519-4700
            </a>
          </div>
        </AnimateIn>
      </section>
    </>
  );
}
