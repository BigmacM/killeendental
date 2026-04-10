import AnimateIn from "@/components/ui/AnimateIn";
import Link from "next/link";
import { Phone, MapPin, Clock, ArrowRight } from "lucide-react";

export default function ContactSection() {
  return (
    <section className="py-24" style={{ background: "var(--cream)" }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          {/* Left — info */}
          <AnimateIn direction="left">
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(102,154,197,0.1)",
                color: "var(--primary-dark)",
              }}
            >
              Visit Us
            </div>
            <h2
              className="text-4xl font-bold mb-6"
              style={{
                fontFamily: "var(--font-merriweather)",
                color: "var(--navy)",
              }}
            >
              We're Here
              <br />
              When You Need Us
            </h2>

            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(102,154,197,0.12)" }}
                >
                  <Phone size={18} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <div
                    className="text-xs uppercase tracking-wider font-semibold mb-1"
                    style={{ color: "var(--primary)" }}
                  >
                    Phone
                  </div>
                  <a
                    href="tel:+12545194700"
                    className="text-xl font-bold hover:underline"
                    style={{ color: "var(--navy)" }}
                  >
                    (254) 519-4700
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(102,154,197,0.12)" }}
                >
                  <MapPin size={18} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <div
                    className="text-xs uppercase tracking-wider font-semibold mb-1"
                    style={{ color: "var(--primary)" }}
                  >
                    Address
                  </div>
                  <a
                    href="https://maps.google.com/?q=1405+E+Elms+Rd+Killeen+TX+76542"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-lg hover:underline"
                    style={{ color: "var(--navy)" }}
                  >
                    1405 E Elms Rd
                    <br />
                    Killeen, TX 76542
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(102,154,197,0.12)" }}
                >
                  <Clock size={18} style={{ color: "var(--primary)" }} />
                </div>
                <div>
                  <div
                    className="text-xs uppercase tracking-wider font-semibold mb-1"
                    style={{ color: "var(--primary)" }}
                  >
                    Hours
                  </div>
                  <div className="space-y-1">
                    <div className="font-bold" style={{ color: "var(--navy)" }}>
                      Monday – Friday
                      <span className="font-normal ml-2 text-sm" style={{ color: "var(--dark)" }}>
                        8:00 AM – 5:00 PM
                      </span>
                    </div>
                    <div style={{ color: "var(--dark)" }} className="text-sm">
                      Saturday – Sunday: Closed
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <Link
              href="/contact#appointment"
              className="group inline-flex items-center gap-2 px-7 py-4 rounded-2xl text-white font-semibold transition-all hover:shadow-xl hover:-translate-y-0.5"
              style={{
                background:
                  "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
              }}
            >
              Schedule an Appointment
              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </AnimateIn>

          {/* Right — Map embed */}
          <AnimateIn direction="right" delay={0.15} className="h-full">
            <div className="rounded-2xl overflow-hidden shadow-lg h-full min-h-80">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3402.0!2d-97.7084!3d31.1171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x864f27c7e0000001%3A0x1!2s1405+E+Elms+Rd%2C+Killeen%2C+TX+76542!5e0!3m2!1sen!2sus!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Killeen Dental Health Center Location"
              />
            </div>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
