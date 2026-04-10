import type { Metadata } from "next";
import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import Link from "next/link";
import { AlertCircle, CheckCircle, Phone, ArrowLeft } from "lucide-react";

export const metadata: Metadata = {
  title: "Oral Cancer Screening",
  description:
    "Advanced oral cancer screening with AI-assisted diagnostics at Killeen Dental Health Center. Early detection saves lives. Schedule your screening today.",
};

const stats = [
  { value: "54,540", label: "New oral cancer cases diagnosed annually in the US" },
  { value: "84%", label: "5-year survival rate when caught in early stages" },
  { value: "1 in 60", label: "Men and 1 in 141 women will develop oral cancer" },
  { value: "2×/year", label: "Recommended screening frequency with routine checkups" },
];

const riskFactors = [
  "Tobacco use (smoking or smokeless)",
  "Heavy alcohol consumption",
  "HPV (Human Papillomavirus) infection",
  "Prolonged sun exposure (lip cancer risk)",
  "Prior oral cancer history",
  "Age 40 and older",
  "Weakened immune system",
  "Poor nutrition / diet",
];

const warningSigns = [
  "A sore or lesion in the mouth that doesn't heal within 2 weeks",
  "White or red patches on gums, tongue, or cheek lining",
  "Unexplained bleeding in the mouth",
  "Unexplained numbness or loss of feeling in the face or neck",
  "Persistent sore throat or hoarseness",
  "Difficulty swallowing or chewing",
  "A lump or thickening in the cheek or neck",
  "Dramatic weight loss",
];

export default function OralCancerScreeningPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "var(--navy)" }}
      >
        <div className="max-w-5xl mx-auto px-6">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm mb-8 hover:underline"
            style={{ color: "rgba(255,255,255,0.6)" }}
          >
            <ArrowLeft size={14} />
            Back to Services
          </Link>

          <AnimateIn>
            <div
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(204,107,90,0.2)",
                color: "#e8a090",
                border: "1px solid rgba(204,107,90,0.3)",
              }}
            >
              <AlertCircle size={13} />
              Early Detection Saves Lives
            </div>
            <h1
              className="text-4xl md:text-5xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Oral Cancer Screening
            </h1>
            <p className="text-lg text-white/75 max-w-2xl mb-8 leading-relaxed">
              Oral cancer is one of the most survivable cancers — when caught early.
              At Killeen Dental Health Center, we perform advanced screenings with
              AI-assisted diagnostics at every routine visit.
            </p>
            <a
              href="tel:+12545194700"
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-2xl font-semibold text-sm transition-all hover:shadow-xl"
              style={{ background: "var(--primary)", color: "white" }}
            >
              <Phone size={16} />
              Schedule a Screening: (254) 519-4700
            </a>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="none" preserveAspectRatio="none" className="w-full h-14">
            <path d="M0,30 C360,0 1080,60 1440,30 L1440,50 L0,50 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <StaggerParent className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s) => (
              <StaggerItem key={s.label}>
                <div
                  className="text-center p-5 rounded-2xl"
                  style={{ background: "var(--cream)", border: "1px solid var(--light)" }}
                >
                  <div
                    className="text-3xl font-black mb-2"
                    style={{
                      fontFamily: "var(--font-merriweather)",
                      color: "var(--primary)",
                    }}
                  >
                    {s.value}
                  </div>
                  <div className="text-xs leading-snug" style={{ color: "var(--dark)" }}>
                    {s.label}
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* What is it */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <AnimateIn direction="left">
              <h2
                className="text-3xl font-bold mb-5"
                style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
              >
                What Is Oral Cancer Screening?
              </h2>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "var(--dark)" }}
              >
                An oral cancer screening is a quick, painless visual and physical examination
                of your mouth, throat, lips, tongue, gums, and surrounding tissues. Our
                doctors look for abnormal sores, lesions, white or red patches, or other
                signs that could indicate precancerous or cancerous changes.
              </p>
              <p
                className="text-base leading-relaxed mb-5"
                style={{ color: "var(--dark)" }}
              >
                As members of the{" "}
                <strong style={{ color: "var(--navy)" }}>Orahh Care Dental Community</strong>,
                our team has access to advanced AI-assisted diagnostics and specialized
                clinical training that enhances our detection capabilities beyond what
                traditional visual exams alone can offer.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--dark)" }}>
                Screenings are included as part of your routine dental checkup — no
                additional appointment needed. We recommend all adult patients receive a
                screening at least twice per year.
              </p>
            </AnimateIn>

            <AnimateIn direction="right" delay={0.15}>
              <div
                className="rounded-2xl p-7"
                style={{
                  background: "rgba(204,107,90,0.06)",
                  border: "2px solid rgba(204,107,90,0.15)",
                }}
              >
                <h3
                  className="text-xl font-bold mb-5"
                  style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                >
                  Warning Signs to Watch For
                </h3>
                <p
                  className="text-sm mb-4 leading-relaxed"
                  style={{ color: "var(--dark)" }}
                >
                  See your dentist immediately if you notice any of the following:
                </p>
                <ul className="space-y-3">
                  {warningSigns.map((s) => (
                    <li key={s} className="flex items-start gap-3 text-sm" style={{ color: "var(--dark)" }}>
                      <AlertCircle
                        size={15}
                        style={{ color: "#cc6b5a", flexShrink: 0, marginTop: 1 }}
                      />
                      {s}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Risk factors */}
      <section className="py-16" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <AnimateIn className="text-center mb-10">
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              Who Is at Higher Risk?
            </h2>
          </AnimateIn>
          <StaggerParent className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {riskFactors.map((f) => (
              <StaggerItem key={f}>
                <div
                  className="rounded-xl p-4 flex items-start gap-3"
                  style={{ background: "white", border: "1px solid var(--light)" }}
                >
                  <CheckCircle size={15} style={{ color: "var(--primary)", flexShrink: 0, marginTop: 1 }} />
                  <span className="text-sm" style={{ color: "var(--dark)" }}>{f}</span>
                </div>
              </StaggerItem>
            ))}
          </StaggerParent>
          <AnimateIn className="text-center mt-8">
            <p className="text-sm" style={{ color: "var(--dark)" }}>
              Even without risk factors, all adults should receive regular screenings.
              Early detection dramatically improves treatment outcomes.
            </p>
          </AnimateIn>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-center"
        style={{
          background: "linear-gradient(135deg, var(--primary) 0%, var(--navy) 100%)",
        }}
      >
        <AnimateIn>
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Schedule Your Oral Cancer Screening
          </h2>
          <p className="text-white/75 mb-8 max-w-xl mx-auto">
            Quick, painless, and potentially life-saving. Included with every
            routine checkup at Killeen Dental Health Center.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact#appointment"
              className="px-8 py-4 rounded-2xl font-semibold text-sm hover:shadow-xl hover:-translate-y-0.5 transition-all"
              style={{ background: "white", color: "var(--navy)" }}
            >
              Book a Checkup
            </Link>
            <a
              href="tel:+12545194700"
              className="px-8 py-4 rounded-2xl font-semibold text-sm border-2 border-white/30 text-white hover:bg-white/10 transition-all flex items-center gap-2"
            >
              <Phone size={15} />
              (254) 519-4700
            </a>
          </div>
        </AnimateIn>
      </section>
    </>
  );
}
