import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy & HIPAA Notice",
  description: "Privacy Policy and HIPAA Notice of Privacy Practices for Killeen Dental Health Center.",
};

export default function PrivacyPolicyPage() {
  const lastUpdated = "January 1, 2024";

  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      {/* Header */}
      <div style={{ background: "var(--navy)" }} className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1
            className="text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Privacy Policy
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">
            Including HIPAA Notice of Privacy Practices · Last Updated: {lastUpdated}
          </p>
        </div>
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 50" fill="var(--cream)" preserveAspectRatio="none" className="w-full h-10">
            <path d="M0,30 C360,0 1080,60 1440,30 L1440,50 L0,50 Z" />
          </svg>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div
          className="bg-white rounded-3xl p-10 shadow-sm"
          style={{ border: "1px solid var(--light)" }}
        >
          <div
            className="rounded-xl p-5 mb-10"
            style={{ background: "rgba(102,154,197,0.08)", border: "1px solid rgba(102,154,197,0.2)" }}
          >
            <p className="text-sm leading-relaxed font-medium" style={{ color: "var(--navy)" }}>
              <strong>IMPORTANT NOTICE:</strong> This Notice describes how medical and dental
              information about you may be used and disclosed, and how you can get access to
              this information. Please review it carefully. This practice is required by law to
              maintain the privacy of your health information and to provide you with this Notice.
            </p>
          </div>

          <div className="space-y-10 text-sm leading-relaxed" style={{ color: "var(--dark)" }}>
            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                1. Who We Are
              </h2>
              <p>
                Killeen Dental Health Center ("Practice", "we", "us", or "our") is a dental
                healthcare provider located at 1405 E Elms Rd, Killeen, TX 76542. We are
                committed to maintaining the confidentiality of your protected health information
                (PHI) as required under the Health Insurance Portability and Accountability Act
                (HIPAA) and applicable state law.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                2. Information We Collect
              </h2>
              <p className="mb-3">
                We collect information to provide dental care services, including:
              </p>
              <ul className="list-disc pl-6 space-y-2">
                <li>Name, address, date of birth, and contact information</li>
                <li>Dental and medical history, treatment records, and X-rays</li>
                <li>Insurance information and billing records</li>
                <li>Payment information</li>
                <li>Information provided through our website contact forms</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                3. How We Use Your Health Information
              </h2>
              <p className="mb-3">We may use and disclose your health information for the following purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Treatment:</strong> To provide, coordinate, and manage dental care and related services.</li>
                <li><strong>Payment:</strong> To obtain payment for services rendered, including submitting claims to your dental insurance.</li>
                <li><strong>Healthcare Operations:</strong> For quality assessment, compliance review, licensing, training, and administrative functions.</li>
                <li><strong>As Required by Law:</strong> To comply with applicable federal, state, or local law.</li>
                <li><strong>Public Health Activities:</strong> To report disease, injury, or other public health information as required.</li>
                <li><strong>Business Associates:</strong> We may share information with third-party service providers (business associates) who perform services on our behalf, under written agreement to protect your information.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                4. Your Rights Under HIPAA
              </h2>
              <p className="mb-3">You have the following rights regarding your protected health information:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li><strong>Right to Access:</strong> You may request a copy of your dental records and health information.</li>
                <li><strong>Right to Amend:</strong> You may request corrections to your records if you believe they are inaccurate or incomplete.</li>
                <li><strong>Right to Accounting of Disclosures:</strong> You may request a list of disclosures we have made of your PHI.</li>
                <li><strong>Right to Restrict:</strong> You may request that we limit how we use or share your information, though we are not always required to agree.</li>
                <li><strong>Right to Confidential Communications:</strong> You may request that we communicate with you in a specific way (e.g., only by mail or at a specific address).</li>
                <li><strong>Right to a Paper Copy of this Notice:</strong> You may request a paper copy at any time, even if you received it electronically.</li>
              </ul>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                5. Website Privacy
              </h2>
              <p className="mb-3">
                Our website may collect non-personally identifiable information such as browser type,
                pages visited, and referring URLs through cookies and analytics tools. This information
                is used to improve our website experience and is not linked to your health records.
              </p>
              <p>
                Information submitted through our online appointment request form is used solely to
                contact you regarding scheduling and is not used for marketing purposes.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                6. Security
              </h2>
              <p>
                We implement appropriate administrative, physical, and technical safeguards to protect
                your health information from unauthorized access, disclosure, alteration, or destruction.
                All staff members are trained on HIPAA privacy requirements.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                7. Complaints
              </h2>
              <p className="mb-3">
                If you believe your privacy rights have been violated, you may file a complaint with
                our practice or with the U.S. Department of Health and Human Services Office for Civil
                Rights. We will not retaliate against you for filing a complaint.
              </p>
              <p>
                To file a complaint with our office, contact us at{" "}
                <a href="tel:+12545194700" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>
                  (254) 519-4700
                </a>{" "}
                or visit us at 1405 E Elms Rd, Killeen, TX 76542.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                8. Changes to This Notice
              </h2>
              <p>
                We reserve the right to change this Notice at any time. Changes will be effective
                immediately upon posting to our website and will apply to all health information we
                maintain. We will post the revised Notice with an updated effective date.
              </p>
            </section>

            <section>
              <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
                9. Contact Us
              </h2>
              <p>
                For questions about this Privacy Policy or our privacy practices, contact:<br /><br />
                <strong style={{ color: "var(--navy)" }}>Killeen Dental Health Center</strong><br />
                1405 E Elms Rd, Killeen, TX 76542<br />
                Phone:{" "}
                <a href="tel:+12545194700" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>
                  (254) 519-4700
                </a>
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
