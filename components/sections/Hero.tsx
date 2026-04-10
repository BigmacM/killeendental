"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Phone, MapPin, Star, ArrowRight } from "lucide-react";


export default function Hero() {
  return (
    <section
      className="relative overflow-hidden min-h-[92vh] flex items-center"
      style={{ background: "var(--cream)" }}
    >
      {/* Animated background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(102,154,197,0.25) 0%, transparent 70%)",
          }}
        />
        <motion.div
          animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2,
          }}
          className="absolute -bottom-32 -left-32 w-[500px] h-[500px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(167,195,141,0.2) 0%, transparent 70%)",
          }}
        />
        {/* Decorative cross/plus shapes */}
        {[
          { top: "15%", left: "10%", size: 20, delay: 0 },
          { top: "70%", left: "5%", size: 14, delay: 1 },
          { top: "20%", right: "12%", size: 16, delay: 0.5 },
          { top: "60%", right: "8%", size: 24, delay: 1.5 },
        ].map((pos, i) => (
          <motion.div
            key={i}
            className="absolute opacity-20"
            style={{ ...pos }}
            animate={{ rotate: 360, opacity: [0.1, 0.25, 0.1] }}
            transition={{
              rotate: { duration: 20 + i * 5, repeat: Infinity, ease: "linear" },
              opacity: { duration: 4, repeat: Infinity, delay: pos.delay },
            }}
          >
            <svg
              width={pos.size}
              height={pos.size}
              viewBox="0 0 20 20"
              fill="none"
            >
              <rect x="8" y="0" width="4" height="20" rx="2" fill="#669AC5" />
              <rect x="0" y="8" width="20" height="4" rx="2" fill="#669AC5" />
            </svg>
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left — text content */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-6"
            style={{
              background: "rgba(102,154,197,0.12)",
              color: "var(--primary-dark)",
              border: "1px solid rgba(102,154,197,0.25)",
            }}
          >
            <div
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: "var(--secondary-dark)" }}
            />
            Now Accepting New Patients
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{
              fontFamily: "var(--font-merriweather)",
              color: "var(--navy)",
            }}
            className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
          >
            Your Dental Home
            <br />
            in{" "}
            <span className="gradient-text">Killeen, TX</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            style={{ color: "var(--dark)" }}
            className="text-lg leading-relaxed mb-8 max-w-lg"
          >
            Comprehensive dental care for the whole family — from preventative
            cleanings and cosmetic veneers to dental implants and laser gum
            therapy. Compassionate care you can trust.
          </motion.p>

          {/* Google rating */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center gap-3 mb-8"
          >
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  size={18}
                  fill="#F59E0B"
                  stroke="none"
                />
              ))}
            </div>
            <span
              style={{ color: "var(--dark)" }}
              className="text-sm font-medium"
            >
              5.0 on Google · Trusted by Killeen families
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/contact#appointment"
              className="group inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl text-white font-semibold text-base transition-all hover:shadow-xl hover:-translate-y-0.5"
              style={{
                background:
                  "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
              }}
            >
              Book an Appointment
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
            <a
              href="tel:+12545194700"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl font-semibold text-base transition-all hover:shadow-md border-2"
              style={{
                color: "var(--navy)",
                borderColor: "var(--primary)",
                background: "white",
              }}
            >
              <Phone size={16} style={{ color: "var(--primary)" }} />
              (254) 519-4700
            </a>
          </motion.div>

          {/* Location pill */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex items-center gap-2 mt-8"
            style={{ color: "var(--dark)" }}
          >
            <MapPin size={14} style={{ color: "var(--primary)" }} />
            <span className="text-sm">1405 E Elms Rd, Killeen, TX 76542</span>
            <span className="text-sm opacity-50">·</span>
            <span className="text-sm">Mon–Fri 8am–5pm</span>
          </motion.div>
        </div>

        {/* Right — visual card stack */}
        <div className="relative h-[520px] hidden lg:flex items-center justify-center">
          {/* Main card */}
          <motion.div
            animate={{ y: [-8, 8, -8] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" as const }}
            className="absolute w-80 rounded-3xl overflow-hidden shadow-2xl"
            style={{ background: "var(--navy)", top: "4%", left: "5%" }}
          >
            <div
              className="h-48 relative overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, var(--primary) 0%, var(--navy) 100%)",
              }}
            >
              <div className="absolute inset-0 flex items-center justify-center">
                <svg
                  width="120"
                  height="120"
                  viewBox="0 0 120 120"
                  fill="none"
                  opacity="0.15"
                >
                  <path
                    d="M60 10C46 10 36 18 28 28C20 38 18 52 21 62C24 72 32 82 40 90C48 98 54 108 60 108C66 108 72 98 80 90C88 82 96 72 99 62C102 52 100 38 92 28C84 18 74 10 60 10Z"
                    fill="white"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                  <div
                    className="text-4xl font-black mb-1"
                    style={{ fontFamily: "var(--font-merriweather)" }}
                  >
                    15+
                  </div>
                  <div className="text-sm opacity-80">Years Serving Killeen</div>
                </div>
              </div>
            </div>
            <div className="p-5 text-white">
              <div className="font-bold text-base mb-1">
                Comprehensive Care
              </div>
              <div className="text-sm opacity-70">
                Preventative · Cosmetic · Implants · Surgery
              </div>
            </div>
          </motion.div>

          {/* Secondary card — insurance */}
          <motion.div
            animate={{ y: [5, -5, 5] }}
            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute rounded-2xl p-5 shadow-xl w-56"
            style={{
              background: "white",
              border: "1px solid var(--light)",
              bottom: "15%",
              left: "0%",
            }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-wider mb-3"
              style={{ color: "var(--primary)" }}
            >
              Insurance Accepted
            </div>
            <div
              className="text-sm font-medium leading-relaxed"
              style={{ color: "var(--dark)" }}
            >
              MetLife · UHC · Humana
              <br />
              Aetna · Guardian · GEHA
              <br />
              + many more
            </div>
          </motion.div>

          {/* Booking pill */}
          <motion.div
            animate={{ y: [-6, 6, -6] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute rounded-2xl px-5 py-4 shadow-xl"
            style={{
              background: "var(--secondary)",
              right: "2%",
              top: "38%",
            }}
          >
            <div className="text-white font-bold text-sm">Open Mon–Fri</div>
            <div className="text-white/80 text-xs mt-0.5">8:00 AM – 5:00 PM</div>
          </motion.div>

          {/* Doctors pill */}
          <motion.div
            animate={{ y: [4, -4, 4] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
            className="absolute rounded-2xl px-5 py-4 shadow-xl"
            style={{
              background: "white",
              border: "1px solid var(--light)",
              right: "5%",
              bottom: "10%",
            }}
          >
            <div
              className="text-xs font-semibold uppercase tracking-wider mb-2"
              style={{ color: "var(--primary)" }}
            >
              Our Doctors
            </div>
            <div
              className="text-sm font-medium"
              style={{ color: "var(--navy)" }}
            >
              Dr. Austin Woodfield, DMD
            </div>
            <div
              className="text-sm font-medium mt-0.5"
              style={{ color: "var(--navy)" }}
            >
              Dr. Hyatt, DMD
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg
          viewBox="0 0 1440 60"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-16"
        >
          <path
            d="M0,40 C360,0 1080,80 1440,40 L1440,60 L0,60 Z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
}
