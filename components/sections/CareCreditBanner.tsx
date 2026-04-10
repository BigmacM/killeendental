import AnimateIn from "@/components/ui/AnimateIn";
import { CreditCard, CheckCircle } from "lucide-react";

const perks = [
  "Low or 0% interest financing options",
  "Approved online in minutes",
  "Use for any dental treatment",
  "Flexible monthly payment plans",
];

export default function CareCreditBanner() {
  return (
    <section
      className="py-20"
      style={{
        background:
          "linear-gradient(135deg, var(--primary) 0%, var(--navy) 60%)",
      }}
    >
      <div className="max-w-5xl mx-auto px-6">
        <AnimateIn className="flex flex-col md:flex-row items-center gap-10">
          {/* Icon */}
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center flex-shrink-0"
            style={{ background: "rgba(255,255,255,0.15)" }}
          >
            <CreditCard size={36} className="text-white" />
          </div>

          {/* Text */}
          <div className="flex-1">
            <h2
              className="text-3xl font-bold text-white mb-3"
              style={{ fontFamily: "var(--font-merriweather)" }}
            >
              Financing Your Care with CareCredit
            </h2>
            <p className="text-white/80 text-base leading-relaxed mb-5">
              Don't let cost stand between you and a healthy smile. CareCredit
              lets you pay for treatment over time — apply today and get an
              answer in seconds.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {perks.map((p) => (
                <div key={p} className="flex items-center gap-2">
                  <CheckCircle
                    size={16}
                    style={{ color: "var(--secondary)", flexShrink: 0 }}
                  />
                  <span className="text-sm text-white/90">{p}</span>
                </div>
              ))}
            </div>
            <a
              href="https://www.carecredit.com/go/446MSB/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block px-8 py-3.5 rounded-xl text-sm font-bold transition-all hover:shadow-xl hover:-translate-y-0.5"
              style={{ background: "var(--secondary)", color: "var(--navy)" }}
            >
              Apply for CareCredit
            </a>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
