import Navbar from "../components/navbar";
import Footer from "../components/footer";

import "./LegalPage.css";

const PrivacyPolicy = () => {
  return (
    <div className="legal-page">
      <Navbar />

      <div className="legal-container">
        <div className="legal-header">
          <span className="legal-label">Privacy Policy</span>
          <h1>How VGlytics handles your data.</h1>
          <p className="legal-updated">Last updated: September 23, 2026</p>
          <div className="legal-note">
            This policy explains what we collect when you use VGlytics and what
            we do with it — including the files you upload and any database you
            connect. If something here is unclear, reach out before you upload
            anything sensitive.
          </div>
        </div>

        <section className="legal-section">
          <h2>1. <span>What this covers</span></h2>
          <p>
            This Privacy Policy applies to VGlytics (the "Service"), including
            our website, dashboard, and any file uploads, database connections,
            or questions you submit through the AI Analyst. It does not cover
            third-party sites we may link to.
          </p>
        </section>

        <section className="legal-section">
          <h2>2. <span>Information we collect</span></h2>
          <p><strong>Account information.</strong> Name, email address, and password
            (stored as a hash, never in plain text) when you sign up.</p>
          <p><strong>Your data files.</strong> Any CSV, Excel, or PDF file you upload,
            and any data retrieved through a live database connection you set up
            (e.g. MySQL, PostgreSQL, MongoDB).</p>
          <p><strong>Questions and queries.</strong> The natural-language questions
            you ask the AI Analyst, so we can generate an answer and improve
            response quality over time.</p>
          <p><strong>Usage data.</strong> Pages visited, features used, and
            approximate session activity, collected to fix bugs and understand
            what's actually being used.</p>
          <p><strong>Device and log data.</strong> IP address, browser type, and
            timestamps, collected automatically for security and abuse
            prevention.</p>
        </section>

        <section className="legal-section">
          <h2>3. <span>How we use it</span></h2>
          <ul>
            <li>To clean, analyze, and generate dashboards, charts, and insights from the data you upload or connect.</li>
            <li>To answer the questions you ask through the AI Analyst.</li>
            <li>To maintain your account, plan, and usage limits.</li>
            <li>To detect anomalies, fraud, or misuse of the Service.</li>
            <li>To send you service-related emails (billing, security alerts, product updates you've opted into).</li>
            <li>To improve VGlytics — generally on aggregated or anonymized patterns, not by reading individual files by hand.</li>
          </ul>
          <p>We do not use your uploaded data to train models shared with other customers.</p>
        </section>

        <section className="legal-section">
          <h2>4. <span>Data storage &amp; security</span></h2>
          <p>
            Your files and connected data are encrypted in transit (TLS) and at
            rest. Access is limited to the systems and personnel that need it to
            operate the Service — support staff do not browse customer data
            without a specific, logged reason such as debugging a ticket you
            raised.
          </p>
          <p>
            No system is perfectly secure. If we ever become aware of a breach
            affecting your data, we will notify affected accounts without
            undue delay.
          </p>
        </section>

        <section className="legal-section">
          <h2>5. <span>Live database connections</span></h2>
          <p>
            If you connect a live database, VGlytics stores the connection
            credentials in encrypted form and only queries the tables or views
            you authorize. We recommend connecting with a read-only database
            user wherever possible.
          </p>
        </section>

        <section className="legal-section">
          <h2>6. <span>Third parties</span></h2>
          <p>
            We use a small number of infrastructure providers to run the
            Service — for example, cloud hosting and, where applicable, an AI
            model provider used to generate natural-language answers. These
            providers process data on our behalf under their own confidentiality
            and security terms; they don't get to use your data for their own
            purposes.
          </p>
          <p>We do not sell your personal data or your uploaded files.</p>
        </section>

        <section className="legal-section">
          <h2>7. <span>Data retention</span></h2>
          <p>
            We keep your files and account data for as long as your account is
            active. If you delete a dataset or your account, it is removed from
            active systems within 30 days, and from backups on their normal
            rotation schedule (typically within 90 days).
          </p>
        </section>

        <section className="legal-section">
          <h2>8. <span>Your rights</span></h2>
          <ul>
            <li>Access a copy of the personal data we hold about you.</li>
            <li>Correct inaccurate account information.</li>
            <li>Delete a specific dataset, or your entire account.</li>
            <li>Export your data in its original format at any time.</li>
            <li>Withdraw consent for optional communications (e.g. product emails).</li>
          </ul>
          <p>To exercise any of these, use the in-app settings or contact us directly.</p>
        </section>

        <section className="legal-section">
          <h2>9. <span>Cookies</span></h2>
          <p>
            We use essential cookies to keep you signed in and remember basic
            preferences (like theme). We do not use third-party advertising
            cookies.
          </p>
        </section>

        <section className="legal-section">
          <h2>10. <span>Children's privacy</span></h2>
          <p>
            VGlytics is not directed at children under 13, and we do not
            knowingly collect data from them.
          </p>
        </section>

        <section className="legal-section">
          <h2>11. <span>Changes to this policy</span></h2>
          <p>
            If we make a material change, we'll update the date at the top of
            this page and, where appropriate, notify you by email before it
            takes effect.
          </p>
        </section>

        <section className="legal-section">
          <h2>12. <span>Contact</span></h2>
          <div className="legal-contact">
            <p>
              Questions about this policy or your data? Reach us at{" "}
              <a href="mailto:privacy@vglytics.com">privacy@vglytics.com</a>.
            </p>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default PrivacyPolicy;