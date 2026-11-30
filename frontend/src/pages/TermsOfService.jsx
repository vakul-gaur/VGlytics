import Navbar from "../components/navbar";
import Footer from "../components/footer";

import "./LegalPage.css";

const TermsOfService = () => {
  return (
    <div className="legal-page">
      <Navbar />

      <div className="legal-container">
        <div className="legal-header">
          <span className="legal-label">Terms of Service</span>
          <h1>The agreement between you and VGlytics.</h1>
          <p className="legal-updated">Last updated: September 23, 2026</p>
          <div className="legal-note">
            By creating an account or using VGlytics, you agree to these terms.
            Please read them before uploading data you can't afford to have
            mishandled.
          </div>
        </div>

        <section className="legal-section">
          <h2>1. <span>Acceptance of terms</span></h2>
          <p>
            These Terms of Service ("Terms") govern your access to and use of
            VGlytics (the "Service"). By using the Service, you confirm you're
            able to enter a binding agreement and agree to these Terms and our{" "}
            <a href="/privacy">Privacy Policy</a>.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. <span>What VGlytics does</span></h2>
          <p>
            VGlytics lets you upload files (CSV, Excel, PDF) or connect a live
            database, automatically cleans and analyzes that data, and
            generates dashboards, charts, and AI-written answers to questions
            you ask about it. It is a tool to help you understand your own
            data faster — not a substitute for professional financial, legal,
            or business judgment.
          </p>
        </section>

        <section className="legal-section">
          <h2>3. <span>Your account</span></h2>
          <ul>
            <li>You must provide accurate information when signing up.</li>
            <li>You're responsible for activity that happens under your account, so keep your password to yourself.</li>
            <li>You must be at least 13 years old to use VGlytics.</li>
            <li>Let us know immediately if you suspect unauthorized access to your account.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>4. <span>Acceptable use</span></h2>
          <p>You agree not to:</p>
          <ul>
            <li>Upload data you don't have the legal right to use or share (e.g. someone else's confidential records without permission).</li>
            <li>Use the Service to store or process sensitive personal data — health records, government ID numbers, payment card data — unless you have a lawful basis and appropriate safeguards in place.</li>
            <li>Attempt to reverse-engineer, scrape, or overload the Service, or interfere with other users' access.</li>
            <li>Use the AI Analyst to generate content that is illegal, harassing, or intended to deceive.</li>
            <li>Resell or sublicense access to the Service without our written permission.</li>
          </ul>
          <p>We may suspend or terminate accounts that violate this section.</p>
        </section>

        <section className="legal-section">
          <h2>5. <span>Your data stays yours</span></h2>
          <p>
            You retain ownership of any data you upload or connect. By using
            the Service, you grant us a limited license to process that data
            solely to provide the Service to you — cleaning it, analyzing it,
            generating dashboards, and answering your questions. We don't
            claim ownership of your data, and we don't use it for purposes
            beyond what you'd reasonably expect from a data analysis tool.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. <span>Plans &amp; billing</span></h2>
          <ul>
            <li>The Free plan is available at no cost, with the usage limits shown on the <a href="/pricing">pricing page</a>.</li>
            <li>Paid plans (Starter, Pro, Team) are billed monthly or yearly in advance, and renew automatically unless canceled.</li>
            <li>You can upgrade, downgrade, or cancel at any time from account settings; changes to a lower tier take effect at the end of the current billing cycle.</li>
            <li>Fees are non-refundable except where required by law.</li>
          </ul>
        </section>

        <section className="legal-section">
          <h2>7. <span>Intellectual property</span></h2>
          <p>
            The VGlytics name, logo, interface, and underlying software are
            owned by us and protected by applicable intellectual property
            laws. These Terms don't grant you any rights to our trademarks or
            branding beyond what's needed to use the Service normally.
          </p>
        </section>

        <section className="legal-section">
          <h2>8. <span>AI-generated insights</span></h2>
          <p>
            Insights, summaries, and answers produced by the AI Analyst are
            generated automatically and may occasionally be incomplete or
            inaccurate. They're meant to help you explore your data faster —
            not to serve as financial, legal, medical, or other professional
            advice. You're responsible for verifying anything you rely on for
            an important decision.
          </p>
        </section>

        <section className="legal-section">
          <h2>9. <span>Disclaimers &amp; limitation of liability</span></h2>
          <p>
            The Service is provided "as is," without warranties of any kind,
            express or implied. To the maximum extent permitted by law,
            VGlytics will not be liable for indirect, incidental, or
            consequential damages arising from your use of the Service,
            including decisions made based on generated insights.
          </p>
        </section>

        <section className="legal-section">
          <h2>10. <span>Termination</span></h2>
          <p>
            You may stop using the Service and delete your account at any
            time. We may suspend or terminate accounts that violate these
            Terms, with notice where reasonably possible. On termination,
            your right to access the Service ends, though data-deletion terms
            in our <a href="/privacy">Privacy Policy</a> still apply.
          </p>
        </section>

        <section className="legal-section">
          <h2>11. <span>Changes to these terms</span></h2>
          <p>
            We may update these Terms from time to time. If a change is
            material, we'll notify you by email or an in-app notice before it
            takes effect. Continuing to use the Service after that means you
            accept the updated Terms.
          </p>
        </section>

        <section className="legal-section">
          <h2>12. <span>Governing law</span></h2>
          <p>
            These Terms are governed by the laws of India, without regard to
            conflict-of-law principles. Any dispute arising from these Terms
            will be subject to the jurisdiction of the courts located in
            India.
          </p>
        </section>

        <section className="legal-section">
          <h2>13. <span>Contact</span></h2>
          <div className="legal-contact">
            <p>
              Questions about these Terms? Reach us at{" "}
              <a href="mailto:legal@vglytics.com">legal@vglytics.com</a>.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default TermsOfService;