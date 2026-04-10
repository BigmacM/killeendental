"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, Menu, X, ChevronDown } from "lucide-react";

const services = [
  { label: "Preventative & Diagnostic", href: "/services#preventative" },
  { label: "Cosmetic Dentistry", href: "/services#cosmetic" },
  { label: "Dental Implants", href: "/services#implants" },
  { label: "Periodontal / Gum Care", href: "/services#periodontal" },
  { label: "Restorative", href: "/services#restorative" },
  { label: "Oral Surgery", href: "/services#surgery" },
  { label: "Oral Cancer Screening", href: "/services/oral-cancer-screening" },
  { label: "Emergency Dental Care", href: "/services#emergency" },
];

const navLinks = [
  { label: "Services", href: "/services", children: services },
  { label: "About", href: "/about" },
  { label: "Patient Info", href: "/patient-info" },
  { label: "Contact", href: "/contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Top utility bar */}
      <div
        style={{ background: "var(--navy)" }}
        className="text-white text-sm py-2 hidden md:block"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span style={{ color: "var(--light)" }} className="text-xs">
            Accepting New Patients — Most Insurance Accepted
          </span>
          <div className="flex items-center gap-6">
            <a
              href="tel:+12545194700"
              className="flex items-center gap-2 hover:text-[#A7C38D] transition-colors"
            >
              <Phone size={13} />
              <span className="font-semibold">(254) 519-4700</span>
            </a>
            <span style={{ color: "var(--light)" }}>
              Mon–Fri: 8:00 AM – 5:00 PM
            </span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <motion.header
        initial={false}
        animate={{
          boxShadow: scrolled
            ? "0 4px 32px rgba(30,58,82,0.12)"
            : "0 0 0 transparent",
          backgroundColor: scrolled ? "#ffffff" : "#ffffff",
        }}
        transition={{ duration: 0.3 }}
        className="sticky top-0 z-50 bg-white"
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              style={{ background: "var(--primary)" }}
              className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 2C9.5 2 7.5 3.5 6 5.5C4.5 7.5 4 10 4.5 12C5 14 6.5 16 8 18C9.5 20 10.5 22 12 22C13.5 22 14.5 20 16 18C17.5 16 19 14 19.5 12C20 10 19.5 7.5 18 5.5C16.5 3.5 14.5 2 12 2Z"
                  fill="white"
                  opacity="0.9"
                />
                <path
                  d="M10 11C10 9.9 10.9 9 12 9C13.1 9 14 9.9 14 11V15C14 16.1 13.1 17 12 17C10.9 17 10 16.1 10 15V11Z"
                  fill="rgba(167,195,141,0.9)"
                />
              </svg>
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-merriweather)",
                  color: "var(--navy)",
                }}
                className="font-bold text-base leading-tight"
              >
                Killeen Dental
              </div>
              <div
                style={{ color: "var(--primary)" }}
                className="text-xs font-medium tracking-wide"
              >
                Health Center
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <button
                    className="flex items-center gap-1 px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                    style={{ color: "var(--dark)" }}
                    onFocus={() => setServicesOpen(true)}
                    onBlur={() => setServicesOpen(false)}
                  >
                    {link.label}
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence>
                    {servicesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 8, scale: 0.97 }}
                        transition={{ duration: 0.18 }}
                        className="absolute top-full left-0 mt-2 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden min-w-56 z-50"
                      >
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            className="block px-5 py-3 text-sm hover:bg-[#F8F6F3] transition-colors"
                            style={{ color: "var(--dark)" }}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className="px-4 py-2 rounded-lg text-sm font-medium transition-colors hover:bg-gray-50"
                  style={{ color: "var(--dark)" }}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/contact#appointment"
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:scale-105 hover:shadow-lg"
              style={{ background: "linear-gradient(135deg, var(--primary), var(--primary-dark))" }}
            >
              Book Appointment
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X size={24} style={{ color: "var(--navy)" }} />
            ) : (
              <Menu size={24} style={{ color: "var(--navy)" }} />
            )}
          </button>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="md:hidden overflow-hidden border-t border-gray-100"
              style={{ background: "var(--cream)" }}
            >
              <div className="px-6 py-4 flex flex-col gap-1">
                <a
                  href="tel:+12545194700"
                  className="flex items-center gap-2 py-3 font-semibold"
                  style={{ color: "var(--primary)" }}
                >
                  <Phone size={16} />
                  (254) 519-4700
                </a>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className="py-3 border-b border-gray-200 text-sm font-medium"
                    style={{ color: "var(--dark)" }}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                ))}
                <Link
                  href="/contact#appointment"
                  className="mt-4 py-3 px-5 rounded-xl text-center text-sm font-semibold text-white"
                  style={{ background: "var(--primary)" }}
                  onClick={() => setMobileOpen(false)}
                >
                  Book Appointment
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>
    </>
  );
}
