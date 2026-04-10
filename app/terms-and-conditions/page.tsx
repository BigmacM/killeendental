import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and Conditions of use for the Killeen Dental Health Center website.",
};

export default function TermsPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--cream)" }}>
      <div style={{ background: "var(--navy)" }} className="py-16">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h1
            className="text-4xl font-bold text-white mb-3"
            style={{ fontFamily: "var(--font-merriweather)" }}
          >
            Terms & Conditions
          </h1>
          <p style={{ color: "rgba(255,255,255,0.7)" }} className="text-sm">
            Last Updated: January 1, 2024
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <div
          className="bg-white rounded-3xl p-10 shadow-sm space-y-10 text-sm leading-relaxed"
          style={{ border: "1px solid var(--light)", color: "var(--dark)" }}
        >
          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using this website (killeendentalhealthcenter.com), you accept
              and agree to be bound by these Terms and Conditions and our Privacy Policy. If you
              do not agree, please do not use this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              2. Not Medical or Dental Advice
            </h2>
            <p>
              The content on this website is provided for informational purposes only and does
              not constitute professional dental or medical advice, diagnosis, or treatment.
              Always seek the advice of a qualified dentist or healthcare provider regarding
              any dental conditions or questions you may have. Do not disregard professional
              advice or delay seeking it because of something you read on this website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              3. Appointment Requests
            </h2>
            <p>
              Submitting an appointment request form on this website does not guarantee an
              appointment. Appointment requests are subject to availability and confirmation
              by our office staff. We will contact you to confirm your appointment within one
              business day of receiving your request.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              4. Intellectual Property
            </h2>
            <p>
              All content on this website, including text, graphics, logos, images, and
              software, is the property of Killeen Dental Health Center or its content
              suppliers and is protected by applicable copyright and intellectual property
              laws. You may not reproduce, distribute, or create derivative works without
              express written permission.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              5. Third-Party Links
            </h2>
            <p>
              This website may contain links to third-party websites (such as CareCredit,
              Orahh Care, or Google Maps). These links are provided for convenience only.
              Killeen Dental Health Center does not endorse, control, or take responsibility
              for the content or privacy practices of any linked third-party website.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              6. Limitation of Liability
            </h2>
            <p>
              Killeen Dental Health Center shall not be liable for any direct, indirect,
              incidental, consequential, or punitive damages arising from your use of this
              website or reliance on any information provided herein. The website is provided
              "as is" without warranties of any kind, express or implied.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              7. Governing Law
            </h2>
            <p>
              These Terms are governed by the laws of the State of Texas. Any disputes
              arising from use of this website shall be subject to the exclusive jurisdiction
              of the courts located in Bell County, Texas.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              8. Changes to Terms
            </h2>
            <p>
              We reserve the right to update these Terms at any time. Changes will be posted
              on this page with an updated effective date. Continued use of the website after
              changes constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold mb-4" style={{ fontFamily: "var(--font-merriweather)", color: "var(--navy)" }}>
              9. Contact
            </h2>
            <p>
              Questions about these Terms? Contact us:<br /><br />
              <strong style={{ color: "var(--navy)" }}>Killeen Dental Health Center</strong><br />
              1405 E Elms Rd, Killeen, TX 76542<br />
              <a href="tel:+12545194700" className="font-semibold hover:underline" style={{ color: "var(--primary)" }}>
                (254) 519-4700
              </a>
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
