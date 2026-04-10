"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import AnimateIn from "@/components/ui/AnimateIn";
import {
  Shield,
  Sparkles,
  Wrench,
  Zap,
  Scissors,
  AlertCircle,
  ArrowUpRight,
} from "lucide-react";

const services = [
  {
    icon: Shield,
    title: "Preventative & Diagnostic",
    color: "#669AC5",
    bg: "rgba(102,154,197,0.08)",
    items: [
      "Dental Cleanings & Checkups",
      "Comprehensive Exams",
      "Digital X-Rays",
      "Fluoride Treatments",
      "Dental Sealants",
      "Intraoral Camera",
      "Oral Cancer Screening",
    ],
    href: "/services#preventative",
  },
  {
    icon: Sparkles,
    title: "Cosmetic Dentistry",
    color: "#A7C38D",
    bg: "rgba(167,195,141,0.1)",
    items: [
      "Teeth Whitening",
      "Porcelain Veneers",
      "Tooth Bonding",
      "Cosmetic Contouring",
      "Smile Makeovers",
      "Invisalign® Treatment",
    ],
    href: "/services#cosmetic",
  },
  {
    icon: Wrench,
    title: "Restorative",
    color: "#4a7eab",
    bg: "rgba(74,126,171,0.08)",
    items: [
      "Tooth-Colored Fillings",
      "Dental Crowns",
      "Dental Bridges",
      "Root Canal Treatment",
      "Cracked Tooth Repair",
      "Dentures",
    ],
    href: "/services#restorative",
  },
  {
    icon: Zap,
    title: "Dental Implants",
    color: "#8aab6f",
    bg: "rgba(138,171,111,0.08)",
    items: [
      "Single Tooth Implants",
      "Implant-Supported Dentures",
      "Esteem Full Arch Implants",
      "Bone Grafting",
      "Sinus Augmentation",
      "Socket Preservation",
    ],
    href: "/services#implants",
  },
  {
    icon: Scissors,
    title: "Periodontal / Gum Care",
    color: "#669AC5",
    bg: "rgba(102,154,197,0.08)",
    items: [
      "Gum Disease Treatment",
      "Scaling & Root Planing",
      "LANAP® Laser Therapy",
      "Laser Assisted Periodontal Therapy",
      "Pocket Reduction Surgery",
    ],
    href: "/services#periodontal",
  },
  {
    icon: AlertCircle,
    title: "Emergency & Specialized",
    color: "#cc6b5a",
    bg: "rgba(204,107,90,0.07)",
    items: [
      "Emergency Dental Care",
      "Oral Trauma Treatment",
      "TMJ / TMD Treatment",
      "Sedation Dentistry",
      "Wisdom Tooth Removal",
      "Frenectomy",
    ],
    href: "/services#emergency",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <AnimateIn className="text-center mb-16">
          <div
            className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
            style={{
              background: "rgba(102,154,197,0.1)",
              color: "var(--primary-dark)",
            }}
          >
            What We Offer
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold mb-5"
            style={{
              fontFamily: "var(--font-merriweather)",
              color: "var(--navy)",
            }}
          >
            Everything Under One Roof
          </h2>
          <p
            className="text-lg max-w-2xl mx-auto"
            style={{ color: "var(--dark)" }}
          >
            From your first checkup to complex implant surgery — we handle it
            all with cutting-edge technology and a caring team.
          </p>
        </AnimateIn>

        <StaggerParent className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <StaggerItem key={service.title}>
                <Link href={service.href} className="group block h-full">
                  <motion.div
                    whileHover={{ y: -4, boxShadow: "0 20px 50px rgba(30,58,82,0.12)" }}
                    transition={{ duration: 0.2 }}
                    className="h-full rounded-2xl p-7 border transition-all cursor-pointer"
                    style={{
                      background: service.bg,
                      borderColor: "rgba(0,0,0,0.06)",
                    }}
                  >
                    <div className="flex items-start justify-between mb-5">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ background: service.color }}
                      >
                        <Icon size={22} color="white" />
                      </div>
                      <ArrowUpRight
                        size={18}
                        className="opacity-0 group-hover:opacity-100 transition-opacity mt-1"
                        style={{ color: service.color }}
                      />
                    </div>
                    <h3
                      className="font-bold text-lg mb-4"
                      style={{
                        fontFamily: "var(--font-merriweather)",
                        color: "var(--navy)",
                      }}
                    >
                      {service.title}
                    </h3>
                    <ul className="space-y-2">
                      {service.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm"
                          style={{ color: "var(--dark)" }}
                        >
                          <div
                            className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ background: service.color }}
                          />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                </Link>
              </StaggerItem>
            );
          })}
        </StaggerParent>

        <AnimateIn className="text-center mt-12" delay={0.2}>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl font-semibold text-white transition-all hover:shadow-xl hover:-translate-y-0.5"
            style={{
              background:
                "linear-gradient(135deg, var(--primary) 0%, var(--navy) 100%)",
            }}
          >
            View All Services
            <ArrowUpRight size={16} />
          </Link>
        </AnimateIn>
      </div>
    </section>
  );
}
