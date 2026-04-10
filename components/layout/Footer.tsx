import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";

const services = [
  { label: "Preventative Care", href: "/services#preventative" },
  { label: "Cosmetic Dentistry", href: "/services#cosmetic" },
  { label: "Dental Implants", href: "/services#implants" },
  { label: "Periodontal Therapy", href: "/services#periodontal" },
  { label: "Oral Surgery", href: "/services#surgery" },
  { label: "Oral Cancer Screening", href: "/services/oral-cancer-screening" },
  { label: "Emergency Care", href: "/services#emergency" },
  { label: "Invisalign", href: "/services#cosmetic" },
];

export default function Footer() {
  return (
    <footer style={{ background: "var(--navy)" }} className="text-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-3 mb-6">
            <div
              style={{ background: "var(--primary)" }}
              className="w-10 h-10 rounded-xl flex items-center justify-center"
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
                style={{ fontFamily: "var(--font-merriweather)" }}
                className="font-bold text-base leading-tight"
              >
                Killeen Dental
              </div>
              <div style={{ color: "var(--primary-light)" }} className="text-xs">
                Health Center
              </div>
            </div>
          </div>
          <p style={{ color: "var(--light)" }} className="text-sm leading-relaxed mb-6">
            Comprehensive dental care for the whole family in Killeen, TX. We're
            committed to your smile and your health.
          </p>
          <a
            href="https://facebook.com/309324609135801"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm hover:bg-white/10 transition-colors"
            style={{ color: "var(--light)" }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            Follow Us
          </a>
        </div>

        {/* Services */}
        <div>
          <h4
            style={{ fontFamily: "var(--font-merriweather)", color: "var(--secondary)" }}
            className="font-bold text-sm mb-5 uppercase tracking-wider"
          >
            Services
          </h4>
          <ul className="space-y-2">
            {services.map((s) => (
              <li key={s.label}>
                <Link
                  href={s.href}
                  style={{ color: "var(--light)" }}
                  className="text-sm hover:text-white transition-colors hover:underline"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Quick Links */}
        <div>
          <h4
            style={{ fontFamily: "var(--font-merriweather)", color: "var(--secondary)" }}
            className="font-bold text-sm mb-5 uppercase tracking-wider"
          >
            Quick Links
          </h4>
          <ul className="space-y-2">
            {[
              { label: "About Us", href: "/about" },
              { label: "Meet the Doctors", href: "/about#doctors" },
              { label: "Patient Info", href: "/patient-info" },
              { label: "First Visit", href: "/patient-info#first-visit" },
              { label: "Insurance", href: "/patient-info#insurance" },
              { label: "CareCredit", href: "/patient-info#carecredit" },
              { label: "Careers", href: "/careers" },
              { label: "Contact", href: "/contact" },
              { label: "Privacy Policy", href: "/privacy-policy" },
              { label: "Terms & Conditions", href: "/terms-and-conditions" },
            ].map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  style={{ color: "var(--light)" }}
                  className="text-sm hover:text-white transition-colors hover:underline"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4
            style={{ fontFamily: "var(--font-merriweather)", color: "var(--secondary)" }}
            className="font-bold text-sm mb-5 uppercase tracking-wider"
          >
            Contact Us
          </h4>
          <div className="space-y-4">
            <a
              href="tel:+12545194700"
              className="flex items-start gap-3 group"
            >
              <Phone
                size={16}
                style={{ color: "var(--primary-light)" }}
                className="mt-0.5 flex-shrink-0"
              />
              <div>
                <div className="text-sm font-semibold group-hover:text-[#8bb5d6] transition-colors">
                  (254) 519-4700
                </div>
                <div style={{ color: "var(--light)" }} className="text-xs">
                  Call or text us
                </div>
              </div>
            </a>
            <a
              href="https://maps.google.com/?q=1405+E+Elms+Rd+Killeen+TX+76542"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 group"
            >
              <MapPin
                size={16}
                style={{ color: "var(--primary-light)" }}
                className="mt-0.5 flex-shrink-0"
              />
              <div>
                <div className="text-sm font-semibold group-hover:text-[#8bb5d6] transition-colors">
                  1405 E Elms Rd
                </div>
                <div style={{ color: "var(--light)" }} className="text-xs">
                  Killeen, TX 76542
                </div>
              </div>
            </a>
            <div className="flex items-start gap-3">
              <Clock
                size={16}
                style={{ color: "var(--primary-light)" }}
                className="mt-0.5 flex-shrink-0"
              />
              <div>
                <div className="text-sm font-semibold">Mon – Fri</div>
                <div style={{ color: "var(--light)" }} className="text-xs">
                  8:00 AM – 5:00 PM
                </div>
                <div style={{ color: "var(--light)" }} className="text-xs mt-1">
                  Sat – Sun: Closed
                </div>
              </div>
            </div>
          </div>

          {/* Appointment CTA */}
          <Link
            href="/contact#appointment"
            className="mt-6 block text-center py-3 px-5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
            style={{ background: "var(--primary)" }}
          >
            Book an Appointment
          </Link>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="border-t text-center py-5"
        style={{ borderColor: "rgba(255,255,255,0.08)", color: "var(--light)" }}
      >
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-2 text-xs">
          <span>
            © {new Date().getFullYear()} Killeen Dental Health Center. All rights
            reserved.
          </span>
          <span>
            Member of the{" "}
            <a
              href="https://orahhcare.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors underline"
            >
              Orahh Care Dental Community
            </a>
          </span>
        </div>
      </div>
    </footer>
  );
}
