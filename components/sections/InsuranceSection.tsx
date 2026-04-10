import AnimateIn from "@/components/ui/AnimateIn";
import { StaggerParent, StaggerItem } from "@/components/ui/StaggerChildren";
import Link from "next/link";

const insurers = [
  "MetLife",
  "United Healthcare",
  "Humana",
  "Aetna",
  "Guardian",
  "GEHA Connection",
  "UCCI",
  "Careington",
  "Unum",
  "Assurant / SunLife",
  "First Continental",
  "And more...",
];

export default function InsuranceSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <AnimateIn direction="left">
            <div
              className="inline-block text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{
                background: "rgba(102,154,197,0.1)",
                color: "var(--primary-dark)",
              }}
            >
              Insurance & Financing
            </div>
            <h2
              className="text-4xl font-bold mb-5"
              style={{
                fontFamily: "var(--font-merriweather)",
                color: "var(--navy)",
              }}
            >
              We Accept Most
              <br />
              Major Insurance Plans
            </h2>
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: "var(--dark)" }}
            >
              We work with a wide range of dental insurance providers to make
              sure your care stays affordable. Not sure if we accept yours? Call
              us — we'll check it out.
            </p>
            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: "var(--dark)" }}
            >
              We also offer{" "}
              <strong style={{ color: "var(--navy)" }}>CareCredit</strong>{" "}
              financing for treatments not covered by insurance — flexible
              payment plans with low or no interest options.
            </p>
            <div className="flex gap-3">
              <Link
                href="/patient-info#insurance"
                className="px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:shadow-md"
                style={{ background: "var(--primary)" }}
              >
                View Insurance Info
              </Link>
              <a
                href="https://www.carecredit.com/go/446MSB/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 rounded-xl text-sm font-semibold border-2 transition-all hover:bg-gray-50"
                style={{ color: "var(--navy)", borderColor: "var(--light)" }}
              >
                Apply for CareCredit
              </a>
            </div>
          </AnimateIn>

          {/* Right — insurance grid */}
          <AnimateIn direction="right" delay={0.15}>
            <StaggerParent className="grid grid-cols-3 gap-3">
              {insurers.map((ins) => (
                <StaggerItem key={ins}>
                  <div
                    className="rounded-xl py-3 px-2 text-center text-xs font-semibold leading-tight transition-all hover:shadow-md"
                    style={{
                      background: "var(--cream)",
                      color: "var(--navy)",
                      border: "1px solid var(--light)",
                    }}
                  >
                    {ins}
                  </div>
                </StaggerItem>
              ))}
            </StaggerParent>
          </AnimateIn>
        </div>
      </div>
    </section>
  );
}
