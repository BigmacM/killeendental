import type { Metadata } from "next";
import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import Link from "next/link";
import { Heart, Award, Users, Star, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Meet the team at Killeen Dental Health Center. Learn about our mission, our doctors Dr. Austin Woodfield DMD and Dr. Hyatt DMD, and our commitment to your care.",
};

const values = [
  {
    icon: Heart,
    title: "Compassionate Care",
    desc: "Every patient is treated with empathy and respect. We listen first, then treat.",
    color: "#e85d5d",
  },
  {
    icon: Award,
    title: "Clinical Excellence",
    desc: "Continued education, the latest technology, and evidence-based protocols.",
    color: "var(--primary)",
  },
  {
    icon: Users,
    title: "Community First",
    desc: "We've been serving Killeen and surrounding communities for over 15 years.",
    color: "var(--secondary-dark)",
  },
  {
    icon: Star,
    title: "Patient Satisfaction",
    desc: "Hundreds of 5-star reviews. Your comfort and results are our measure of success.",
    color: "#F59E0B",
  },
];

const timeline = [
  { year: "Day 1", event: "Practice founded in Killeen, TX with a vision for comprehensive, accessible dental care." },
  { year: "Growth", event: "Expanded service offerings to include dental implants, laser therapy, and cosmetic dentistry." },
  { year: "Innovation", event: "Adopted digital X-rays, intraoral cameras, and AI-assisted diagnostics." },
  { year: "Community", event: "Joined the Orahh Care Dental Community, connecting us to a national network of excellence." },
  { year: "Today", event: "Proudly serving thousands of Killeen families with a full-service dental team and modern facility." },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: "var(--navy)" }}
      >
        <div
          className="absolute top-0 left-0 w-96 h-96 opacity-10"
          style={{
            background: "radial-gradient(circle, var(--secondary) 0%, transparent 70%)",
          }}
        />
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <AnimateIn>
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{ background: "rgba(167,195,141,0.2)", color: "#A7C38D" }}
            >
              Our Story
            </div>
            <h1
              className="text-5xl font-bold text-white mb-5"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              About Killeen Dental
              <br />
              Health Center
            </h1>
            <p className="text-lg text-white/75 max-w-2xl mx-auto leading-relaxed">
              We believe that excellent dental care changes lives. Our mission is to
              provide every patient — from their first checkup to their final crown —
              with care that is thorough, compassionate, and built to last.
            </p>
          </AnimateIn>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="white" preserveAspectRatio="none" className="w-full h-14">
            <path d="M0,30 C360,0 1080,60 1440,30 L1440,50 L0,50 Z" />
          </svg>
        </div>
      </section>

      {/* Our Mission */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-14 items-center">
            <AnimateIn direction="left">
              <h2
                className="text-3xl font-bold mb-5"
                style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
              >
                Dentistry With Heart, Right Here in Killeen
              </h2>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--dark)" }}>
                Killeen Dental Health Center was founded on a simple idea: that great
                dental care should be accessible, comfortable, and genuinely effective
                for every member of your family.
              </p>
              <p className="text-base leading-relaxed mb-4" style={{ color: "var(--dark)" }}>
                Over the years, we've invested in advanced technology, expanded our team,
                and grown our service offerings — all in service of one goal: being the
                dental home you trust for life.
              </p>
              <p className="text-base leading-relaxed" style={{ color: "var(--dark)" }}>
                We're proud members of the{" "}
                <a
                  href="https://orahhcare.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold hover:underline"
                  style={{ color: "var(--primary)" }}
                >
                  Orahh Care Dental Community
                </a>
                , a national network of practices dedicated to raising the standard of
                oral healthcare — giving our patients access to AI diagnostics, advanced
                clinical training, and collective best practices.
              </p>
            </AnimateIn>

            <AnimateIn direction="right" delay={0.15}>
              {/* Timeline */}
              <div className="relative pl-8">
                <div
                  className="absolute left-3 top-0 bottom-0 w-0.5"
                  style={{ background: "var(--light)" }}
                />
                <div className="space-y-7">
                  {timeline.map((t, i) => (
                    <div key={i} className="relative">
                      <div
                        className="absolute -left-8 w-6 h-6 rounded-full border-2 flex items-center justify-center"
                        style={{ background: "white", borderColor: "var(--primary)" }}
                      >
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ background: "var(--primary)" }}
                        />
                      </div>
                      <div
                        className="text-xs font-bold uppercase tracking-wider mb-1"
                        style={{ color: "var(--primary)" }}
                      >
                        {t.year}
                      </div>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--dark)" }}>
                        {t.event}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </AnimateIn>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20" style={{ background: "var(--cream)" }}>
        <div className="max-w-5xl mx-auto px-6">
          <AnimateIn className="text-center mb-14">
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              What We Stand For
            </h2>
          </AnimateIn>
          <StaggerParent className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((v) => {
              const Icon = v.icon;
              return (
                <StaggerItem key={v.title}>
                  <div
                    className="rounded-2xl p-7 flex items-start gap-5"
                    style={{ background: "white", border: "1px solid var(--light)" }}
                  >
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ background: `${v.color}18` }}
                    >
                      <Icon size={22} style={{ color: v.color }} />
                    </div>
                    <div>
                      <h3
                        className="font-bold text-base mb-2"
                        style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
                      >
                        {v.title}
                      </h3>
                      <p className="text-sm leading-relaxed" style={{ color: "var(--dark)" }}>
                        {v.desc}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerParent>
        </div>
      </section>

      {/* Doctors section */}
      <section id="doctors" className="py-20 bg-white scroll-mt-20">
        <div className="max-w-5xl mx-auto px-6">
          <AnimateIn className="text-center mb-14">
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-4"
              style={{ background: "rgba(102,154,197,0.1)", color: "var(--primary-dark)" }}
            >
              The Team
            </div>
            <h2
              className="text-3xl font-bold"
              style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}
            >
              Meet Our Doctors
            </h2>
          </AnimateIn>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                name: "Dr. Austin Woodfield",
                creds: "DMD",
                title: "Lead Dentist",
                initials: "AW",
                color: "var(--primary)",
                bgGrad: "linear-gradient(135deg, #1E3A52, #2d5278)",
                bio: `Dr. Woodfield completed his Doctor of Dental Medicine degree with honors and has spent years building a reputation as one of Killeen's most trusted dental providers. He is known for his calm chairside manner, thoroughness, and commitment to staying current with the latest dental techniques.

His areas of expertise include dental implants, cosmetic smile transformations, and full-mouth rehabilitation. As a certified Invisalign® provider, he has helped hundreds of patients achieve straighter smiles without traditional braces.

Dr. Woodfield is an active member of the Orahh Care Dental Community and regularly participates in continuing education to bring the latest innovations to his patients.`,
                specialties: ["Dental Implants", "Invisalign®", "Cosmetic Dentistry", "Full-Mouth Rehabilitation"],
              },
              {
                name: "Dr. Hyatt",
                creds: "DMD",
                title: "Associate Dentist",
                initials: "DH",
                color: "var(--secondary-dark)",
                bgGrad: "linear-gradient(135deg, #3a5230, #5a7a4a)",
                bio: `Dr. Hyatt brings a gentle, patient-centered approach to every aspect of dental care. Her background includes advanced training in periodontal therapy and laser dentistry, making her particularly skilled at treating gum disease with minimal discomfort.

She is passionate about patient education — taking time to ensure each patient understands their diagnosis and all available treatment options before any work begins. Patients consistently praise her calm, reassuring demeanor.

Dr. Hyatt is LANAP® certified and specializes in laser-assisted periodontal therapy, which offers faster healing and less post-procedure pain than traditional gum surgery.`,
                specialties: ["LANAP® Laser Therapy", "Periodontal Disease", "Preventative Care", "Anxiety-Free Dentistry"],
              },
            ].map((doc) => (
              <AnimateIn key={doc.name}>
                <div
                  className="rounded-3xl overflow-hidden shadow-md h-full flex flex-col"
                  style={{ border: "1px solid var(--light)" }}
                >
                  <div className="relative px-8 pt-8 pb-14" style={{ background: doc.bgGrad }}>
                    <div
                      className="w-20 h-20 rounded-full flex items-center justify-center mb-4 border-4 border-white/20"
                      style={{ background: doc.color }}
                    >
                      <span
                        className="text-2xl font-black text-white"
                        style={{ fontFamily: "var(--font-merriweather)" }}
                      >
                        {doc.initials}
                      </span>
                    </div>
                    <h3
                      className="text-2xl font-bold text-white"
                      style={{ fontFamily: "var(--font-merriweather)" }}
                    >
                      {doc.name}, {doc.creds}
                    </h3>
                    <p className="text-white/70 text-sm">{doc.title}</p>
                    <div className="absolute bottom-0 left-0 right-0">
                      <svg viewBox="0 0 400 30" fill="white" preserveAspectRatio="none" className="w-full h-8">
                        <path d="M0,15 C100,0 300,30 400,15 L400,30 L0,30 Z" />
                      </svg>
                    </div>
                  </div>
                  <div className="bg-white px-8 py-7 flex-1">
                    <p className="text-sm leading-relaxed mb-6 whitespace-pre-line" style={{ color: "var(--dark)" }}>
                      {doc.bio}
                    </p>
                    <div>
                      <div
                        className="text-xs font-bold uppercase tracking-wider mb-3"
                        style={{ color: doc.color }}
                      >
                        Specialties
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {doc.specialties.map((s) => (
                          <span
                            key={s}
                            className="px-3 py-1 rounded-full text-xs font-medium"
                            style={{ background: `${doc.color}15`, color: doc.color }}
                          >
                            {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateIn>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-16 text-center"
        style={{ background: "var(--navy)" }}
      >
        <AnimateIn>
          <h2
            className="text-3xl font-bold text-white mb-4"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Ready to Meet the Team?
          </h2>
          <p className="text-white/70 mb-8">
            New patient appointments available now. We'd love to be your dental home.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Link
              href="/contact#appointment"
              className="px-8 py-4 rounded-2xl font-semibold text-sm hover:shadow-xl transition-all"
              style={{ background: "var(--primary)", color: "white" }}
            >
              Book Your First Visit
            </Link>
            <a
              href="tel:+12545194700"
              className="px-8 py-4 rounded-2xl font-semibold text-sm border-2 border-white/20 text-white hover:bg-white/10 transition-all flex items-center gap-2"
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
