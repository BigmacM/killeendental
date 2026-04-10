import type { Metadata } from "next";
import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import Link from "next/link";
import { CheckCircle, FileText, CreditCard, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "Patient Info",
  description:
    "Everything you need to know before your first visit to Killeen Dental Health Center — insurance, financing, what to bring, and more.",
};

const insurers = [
  "MetLife", "United Healthcare (UHC)", "Humana", "Aetna", "Guardian",
  "GEHA Connection", "UCCI", "Careington", "Unum", "Assurant / SunLife",
  "First Continental", "And many more — call to verify",
];

const firstVisitSteps = [
  {
    step: "1",
    title: "Arrive 10–15 Minutes Early",
    desc: "This gives you time to complete new patient paperwork and insurance verification before your appointment begins.",
  },
  {
    step: "2",
    title: "Bring Your Insurance Card",
    desc: "Have your dental insurance card ready, along with a photo ID. If you don't have insurance, we'll discuss payment options.",
  },
  {
    step: "3",
    title: "List of Current Medications",
    desc: "Please bring a current list of all medications, vitamins, and supplements. Some can affect dental treatment and anesthesia.",
  },
  {
    step: "4",
    title: "Previous Dental Records (If Available)",
    desc: "If you have recent X-rays from a previous dentist, bring them along — it may reduce the number of new images needed.",
  },
  {
    step: "5",
    title: "Medical History Form",
    desc: "Be prepared to complete a comprehensive medical history form. Disclose all health conditions, allergies, and past dental work.",
  },
  {
    step: "6",
    title: "Your Questions & Concerns",
    desc: "Write down any specific concerns, pain areas, or cosmetic goals. Our doctors will make time to address them all.",
  },
];

export default function PatientInfoPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative py-20 overflow-hidden"
        style={{ background: "var(--navy)" }}
      >
        <div className="max-w-4xl mx-auto px-6 text-center">
          <AnimateIn>
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{ background: "rgba(167,195,141,0.2)", color: "#A7C38D" }}
            >
              Patient Resources
            </div>
            <h1
              className="text-5xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Patient Information
            </h1>
            <p className="text-lg text-white/70 max-w-xl mx-auto">
              Everything you need to know before, during, and after your visit —
              from your first appointment to ongoing care.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="white" preserveAspectRatio="none" className="w-full h-14">
            <path d="M0,30 C360,0 1080,60 1440,30 L1440,50 L0,50 Z" />
          </svg>
        </div>
      </section>

      {/* First Visit */}
      <section id="first-visit" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6">
          <AnimateIn className="mb-12">
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(102,154,197,0.1)", color: "var(--primary-dark)" }}
            >
              New Patients
            </div>
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              Your First Visit — What to Expect
            </h2>
            <p className="mt-4 text-base max-w-2xl" style={{ color: "var(--dark)" }}>
              We want your first appointment to go smoothly. Here's a step-by-step
              guide to help you prepare.
            </p>
          </AnimateIn>

          <StaggerParent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {firstVisitSteps.map((s) => (
              <StaggerItem key={s.step}>
                <div
                  className="rounded-2xl p-6 flex items-start gap-5 h-full"
                  style={{ background: "var(--cream)", border: "1px solid var(--light)" }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-black text-sm flex-shrink-0"
                    style={{ background: "var(--primary)", fontFamily: "var(--font-merriweather)" }}
                  >
                    {s.step}
                  </div>
                  <div>
                    <h3 className="font-bold mb-2 text-base" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                      {s.title}
                    </h3>
                    <p className="text-sm leading-relaxed" style={{ color: "var(--dark)" }}>
                      {s.desc}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerParent>
        </div>
      </section>

      {/* Insurance */}
      <section id="insurance" className="py-20 scroll-mt-20" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-start">
            <AnimateIn direction="left">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
                style={{ background: "rgba(102,154,197,0.1)", color: "var(--primary-dark)" }}
              >
                <FileText size={13} />
                Insurance
              </div>
              <h2
                className="text-3xl font-bold mb-5"
                style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
              >
                Insurance We Accept
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--dark)" }}>
                We accept most major dental insurance plans and work directly with your
                insurer to maximize your benefits and minimize your out-of-pocket costs.
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--dark)" }}>
                Not sure if we're in-network? Call us and we'll verify your benefits before
                your appointment — free of charge.
              </p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--dark)" }}>
                <strong style={{ color: "var(--navy)" }}>Important:</strong> We recommend
                calling your insurance provider directly to confirm coverage details for
                specific procedures. Your coverage can vary by plan type and procedure code.
              </p>
              <a
                href="tel:+12545194700"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm text-white transition-all hover:shadow-md"
                style={{ background: "var(--primary)" }}
              >
                <Phone size={15} />
                Verify Your Insurance
              </a>
            </AnimateIn>

            <AnimateIn direction="right" delay={0.15}>
              <div
                className="rounded-2xl p-7"
                style={{ background: "white", border: "1px solid var(--light)" }}
              >
                <h3
                  className="font-bold text-base mb-5"
                  style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                >
                  Accepted Plans Include:
                </h3>
                <ul className="space-y-3">
                  {insurers.map((ins) => (
                    <li key={ins} className="flex items-center gap-3 text-sm" style={{ color: "var(--dark)" }}>
                      <CheckCircle size={15} style={{ color: "var(--secondary-dark)", flexShrink: 0 }} />
                      {ins}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* CareCredit */}
      <section id="carecredit" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <AnimateIn direction="left">
              <div
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
                style={{ background: "rgba(167,195,141,0.12)", color: "var(--secondary-dark)" }}
              >
                <CreditCard size={13} />
                Financing
              </div>
              <h2
                className="text-3xl font-bold mb-5"
                style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
              >
                CareCredit Healthcare Financing
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--dark)" }}>
                We understand that dental care is an investment. CareCredit makes it easy to
                get the treatment you need now and pay over time — with flexible monthly
                payment plans that fit your budget.
              </p>
              <ul className="space-y-3 mb-7">
                {[
                  "Apply online in minutes — get an answer right away",
                  "0% interest promotional financing available",
                  "Use for any dental treatment",
                  "No annual fee for the CareCredit card",
                  "Accepted at thousands of healthcare providers",
                ].map((p) => (
                  <li key={p} className="flex items-start gap-3 text-sm" style={{ color: "var(--dark)" }}>
                    <CheckCircle size={15} style={{ color: "var(--secondary-dark)", flexShrink: 0, marginTop: 1 }} />
                    {p}
                  </li>
                ))}
              </ul>
              <a
                href="https://www.carecredit.com/go/446MSB/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm transition-all hover:shadow-lg hover:-translate-y-0.5"
                style={{ background: "linear-gradient(135deg, var(--primary), var(--navy))", color: "white" }}
              >
                Apply for CareCredit
              </a>
            </AnimateIn>

            <AnimateIn direction="right" delay={0.15}>
              <div
                className="rounded-2xl p-8 text-center"
                style={{
                  background: "linear-gradient(135deg, var(--primary) 0%, var(--navy) 100%)",
                }}
              >
                <CreditCard size={48} className="mx-auto mb-5 text-white opacity-90" />
                <h3
                  className="text-xl font-bold text-white mb-3"
                  style={{ fontFamily: "var(--font-merriweather)" }}
                >
                  Don't Let Cost Hold You Back
                </h3>
                <p className="text-white/75 text-sm leading-relaxed mb-6">
                  Your oral health directly impacts your overall health. We believe
                  everyone deserves access to quality dental care — and CareCredit
                  helps make that possible.
                </p>
                <div className="grid grid-cols-2 gap-3 text-left mb-6">
                  {[
                    { label: "Min. Monthly Payment", value: "Low as $XX/mo" },
                    { label: "Promotional Periods", value: "6, 12, 18, 24 mo" },
                    { label: "Credit Decision", value: "Instant online" },
                    { label: "Use At", value: "Our office only" },
                  ].map((i) => (
                    <div key={i.label} className="bg-white/10 rounded-xl p-3">
                      <div className="text-white/60 text-xs mb-1">{i.label}</div>
                      <div className="text-white font-semibold text-sm">{i.value}</div>
                    </div>
                  ))}
                </div>
                <a
                  href="https://www.carecredit.com/go/446MSB/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 rounded-xl font-semibold text-sm transition-all hover:opacity-90"
                  style={{ background: "var(--secondary)", color: "var(--navy)" }}
                >
                  Apply Now — Free to Apply
                </a>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16" style={{ background: "var(--cream)" }}>
        <div className="max-w-3xl mx-auto px-6">
          <AnimateIn className="text-center mb-10">
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              Common Questions
            </h2>
          </AnimateIn>
          <StaggerParent className="space-y-4">
            {[
              {
                q: "Do I need a referral to see a dentist?",
                a: "No referral is needed. You can call us directly to schedule an appointment as a new or existing patient.",
              },
              {
                q: "What if I have dental anxiety?",
                a: "We offer sedation dentistry for anxious patients. Our team is experienced in creating a calm, judgment-free environment — tell us about your concerns and we'll work with you.",
              },
              {
                q: "How often should I visit the dentist?",
                a: "Most adults benefit from two checkups and cleanings per year. Patients with gum disease or other conditions may need more frequent visits.",
              },
              {
                q: "What if I have a dental emergency?",
                a: "Call us at (254) 519-4700. We prioritize emergency cases and work to get you seen same-day whenever possible.",
              },
              {
                q: "Do you see children?",
                a: "Yes! We see patients of all ages and provide comprehensive family dental care, including pediatric cleanings and sealants.",
              },
            ].map((faq, i) => (
              <StaggerItem key={i}>
                <div
                  className="rounded-2xl p-6"
                  style={{ background: "white", border: "1px solid var(--light)" }}
                >
                  <h4
                    className="font-bold mb-2"
                    style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                  >
                    {faq.q}
                  </h4>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--dark)" }}>
                    {faq.a}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerParent>
        </div>
      </section>
    </>
  );
}
