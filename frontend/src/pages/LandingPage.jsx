import React, { useState, useEffect, useRef } from "react";
import { FiArrowRight, FiFileText, FiDatabase, FiSearch, FiTerminal,
  FiCheckCircle, FiCheck, FiAlertTriangle, FiTrendingUp } from "react-icons/fi";
import { BsFileEarmarkSpreadsheet, BsGraphUp, BsShieldCheck, BsCpuFill, BsLightbulb } from "react-icons/bs";
import { RiShieldFlashLine, RiLockPasswordLine, RiTimeLine, RiUserSharedLine } from "react-icons/ri";
import Navbar from "../components/navbar";
import Footer from "../components/footer";
import "./LandingPage.css";

const LandingPage = () => {
  const pageRef = useRef(null);
  const [activeSourceTab, setActiveSourceTab] = useState("db");

  const sourceData = {
    db: {
      badge: "LIVE CONNECTION",
      title: "Direct Database Sync",
      desc: "Connect your MySQL, PostgreSQL, or MongoDB database. The system automatically reads updates so you never have to re-upload files.",
      meta: ["PostgreSQL & MySQL", "MongoDB Support", "Auto-Refresh"],
      snippet: "$ vgl connect --database=postgresql://localhost:5432/my_store"
    },
    csv: {
      badge: "SPREADSHEETS",
      title: "CSV Files",
      desc: "Drop in your raw CSV files. The platform automatically cleans messy rows, fixes date formats, and handles empty cells.",
      meta: ["Fast Processing", "Auto Cleaning", "Large File Support"],
      snippet: "$ vgl upload --file=monthly_sales.csv"
    },
    excel: {
      badge: "WORKBOOKS",
      title: "Excel Spreadsheets (.xlsx)",
      desc: "Upload multi-tab Excel workbooks. The system pulls clean tables without breaking over complex formulas or merged headers.",
      meta: ["All Tabs Read", "Clean Tables", "Formula Handling"],
      snippet: "$ vgl upload --file=finance_report.xlsx"
    },
    pdf: {
      badge: "DOCUMENTS",
      title: "PDF Reports",
      desc: "Extracts tables directly out of PDF documents. No more manual copying and pasting numbers into spreadsheets.",
      meta: ["Table Detection", "Text Reading", "Direct Export"],
      snippet: "$ vgl parse-pdf --file=annual_report.pdf"
    }
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.1 }
    );

    const elements = pageRef.current?.querySelectorAll(".canvas-reveal");
    elements?.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="v-canvas-root" ref={pageRef}>
      <Navbar />
      <section id="home" className="v-hero-canvas">
        <div className="v-container">
          <div className="v-hero-split">
            <div className="v-hero-editorial canvas-reveal">
              <div className="v-meta-tag">
                <span className="v-pulse-dot"></span>
                AI Business Intelligence
              </div>

              <h1 className="v-hero-title">
                Messy data in.
                <br />
                <span className="v-gradient-text">Clear decisions</span> out.
              </h1>

              <p className="v-hero-desc">
                Connect your database or upload a file. VGlytics fixes errors,
                builds charts automatically, and gives you direct answers when you ask in plain English.
              </p>

              <div className="v-cta-track">
                <a href="/getstarted" className="v-btn-primary">
                  Get Started
                  <FiArrowRight size={16} />
                </a>
              </div>

              <div className="v-trust-strip">
                <span><FiCheckCircle size={14} /> No SQL required</span>
                <span className="v-sep">/</span>
                <span><FiCheckCircle size={14} /> Instant automated charts</span>
                <span className="v-sep">/</span>
                <span><FiCheckCircle size={14} /> Ask questions in plain English</span>
              </div>
            </div>

            <div className="v-workbench-viewport canvas-reveal">
              <div className="v-viewport-header">
                <div className="v-viewport-controls">
                  <span></span><span></span><span></span>
                </div>
                <div className="v-viewport-path">
                  <FiTerminal size={12} /> vglytics // live_data_test.py
                </div>
                <div className="v-viewport-stat">STATUS: READY</div>
              </div>

              <div className="v-viewport-matrix">
                <div className="v-matrix-row v-matrix-head">
                  <span>DATA COLUMN</span>
                  <span>ISSUE FOUND</span>
                  <span>ACTION TAKEN</span>
                  <span>STATUS</span>
                </div>
                <div className="v-matrix-row">
                  <code>Total_Sales</code>
                  <span>Currency Missing</span>
                  <code>Added Dollar Sign ($)</code>
                  <span className="v-tag-ok">Valid</span>
                </div>
                <div className="v-matrix-row v-row-dimmed">
                  <code>Order_Date</code>
                  <span className="v-warn">Mixed Date Styles</span>
                  <code>Standardized to YYYY-MM-DD</code>
                  <span className="v-tag-fix">Auto-fixed</span>
                </div>
                <div className="v-matrix-row">
                  <code>Category</code>
                  <span className="v-warn">Typo: &quot;elctronics&quot;</span>
                  <code>Corrected to &quot;Electronics&quot;</code>
                  <span className="v-tag-ok">Resolved</span>
                </div>
                <div className="v-matrix-row">
                  <code>Row 24</code>
                  <span className="v-warn">Duplicate Entry</span>
                  <code>Removed extra copy</code>
                  <span className="v-tag-fix">Cleaned</span>
                </div>
              </div>

              <div className="v-viewport-ledger">
                <div className="v-ledger-meta">
                  <span className="v-ledger-pill">3 issues cleaned</span>
                  <span className="v-ledger-pill v-pill-blue">Simple Summary</span>
                </div>
                <p className="v-ledger-insight">
                  &quot;<strong>Electronics</strong> was your top seller this month, driving an <strong>18%</strong> increase in overall revenue.&quot;
                </p>
                <div className="v-vector-waveform">
                  <svg viewBox="0 0 400 48" preserveAspectRatio="none">
                    <path
                      d="M0,38 L40,30 L80,34 L130,16 L180,24 L240,10 L300,20 L350,6 L400,14"
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth="2.5"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <section id="how-it-works" className="v-track-section">
        <div className="v-container">
          <div className="v-section-mast canvas-reveal">
            <span className="v-mono-index">[ 01. HOW IT WORKS ]</span>
            <h2>From raw file to useful answers in four steps.</h2>
            <p>Upload your file and let the platform do all the heavy lifting.</p>
          </div>

          <div className="v-railway-track canvas-reveal">
            <div className="v-railway-node">
              <div className="v-node-step">01</div>
              <div className="v-node-body">
                <h3>Add Your Data</h3>
                <p>
                  Upload your Excel, CSV, or PDF file, or link your live database.
                </p>
              </div>
            </div>

            <div className="v-railway-node">
              <div className="v-node-step">02</div>
              <div className="v-node-body">
                <h3>Auto Clean &amp; Check</h3>
                <p>
                  The system automatically fixes missing cells, spelling errors, and duplicate entries.
                </p>
              </div>
            </div>

            <div className="v-railway-node">
              <div className="v-node-step">03</div>
              <div className="v-node-body">
                <h3>Ask a Question</h3>
                <p>
                  Type like you talk: &quot;Which product sold the most last month?&quot; — no code needed.
                </p>
              </div>
            </div>

            <div className="v-railway-node">
              <div className="v-node-step">04</div>
              <div className="v-node-body">
                <h3>Get Charts &amp; Answers</h3>
                <p>
                  Get instant interactive charts and clear written explanations on your screen.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="v-features-section">
        <div className="v-container">
          <div className="v-section-mast canvas-reveal">
            <span className="v-mono-index">[ 02. KEY FEATURES ]</span>
            <h2>What VGlytics does for you.</h2>
            <p>
              Automates the boring parts of working with spreadsheets in seconds.
            </p>
          </div>

          <div className="v-spec-grid canvas-reveal">
            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">01</span>
                <BsShieldCheck size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>Automatic Data Cleaning</h3>
                <p>
                  Fixes wrong date formats, empty cells, and repeated rows without manual formulas.
                </p>
              </div>
            </div>

            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">02</span>
                <BsCpuFill size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>Understands Your Business</h3>
                <p>
                  Identifies which columns represent money, which are regions, and which are products.
                </p>
              </div>
            </div>

            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">03</span>
                <BsGraphUp size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>Ready-Made Dashboards</h3>
                <p>
                  Selects the best charts for your data automatically. Filter by date, region, or category easily.
                </p>
              </div>
            </div>

            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">04</span>
                <FiSearch size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>Plain-English Questions</h3>
                <p>
                  Ask questions in everyday words and get accurate answers backed by your actual numbers.
                </p>
              </div>
            </div>

            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">05</span>
                <FiAlertTriangle size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>Drop &amp; Error Alerts</h3>
                <p>
                  Spots unexpected drops in revenue or spikes in cost and explains what caused them.
                </p>
              </div>
            </div>

            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">06</span>
                <FiTrendingUp size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>Future Trend Estimates</h3>
                <p>
                  Uses past performance to project future sales and demand so you can plan ahead.
                </p>
              </div>
            </div>

            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">07</span>
                <BsLightbulb size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>Smart Suggestions</h3>
                <p>
                  Highlights underperforming products and areas where your business has growth opportunities.
                </p>
              </div>
            </div>

            <div className="v-spec-item">
              <div className="v-spec-meta">
                <span className="v-spec-idx">08</span>
                <RiUserSharedLine size={20} className="v-spec-icon" />
              </div>
              <div className="v-spec-content">
                <h3>One-Click Reports</h3>
                <p>
                  Export your charts and insights straight to neat PDF or Excel files ready to share.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="data-sources" className="v-sources-section">
        <div className="v-container">
          <div className="v-section-mast canvas-reveal">
            <span className="v-mono-index">[ 03. DATA SOURCES ]</span>
            <h2>Works with the files you already use.</h2>
          </div>

          <div className="v-sources-console canvas-reveal">
            <div className="v-bus-ribbon">
              <button
                type="button"
                className={`v-bus-tab ${activeSourceTab === "db" ? "v-bus-active" : ""}`}
                onClick={() => setActiveSourceTab("db")}
              >
                <FiDatabase size={16} /> Live Database
              </button>
              <button
                type="button"
                className={`v-bus-tab ${activeSourceTab === "csv" ? "v-bus-active" : ""}`}
                onClick={() => setActiveSourceTab("csv")}
              >
                <FiFileText size={16} /> CSV File
              </button>
              <button
                type="button"
                className={`v-bus-tab ${activeSourceTab === "excel" ? "v-bus-active" : ""}`}
                onClick={() => setActiveSourceTab("excel")}
              >
                <BsFileEarmarkSpreadsheet size={16} /> Excel File
              </button>
              <button
                type="button"
                className={`v-bus-tab ${activeSourceTab === "pdf" ? "v-bus-active" : ""}`}
                onClick={() => setActiveSourceTab("pdf")}
              >
                <FiFileText size={16} /> PDF Report
              </button>
            </div>

            <div className="v-bus-tab-content" key={activeSourceTab}>
              <div className="v-tab-left">
                <span className="v-tab-badge">{sourceData[activeSourceTab].badge}</span>
                <h3>{sourceData[activeSourceTab].title}</h3>
                <p>{sourceData[activeSourceTab].desc}</p>
                <div className="v-tab-meta-list">
                  {sourceData[activeSourceTab].meta.map((item, idx) => (
                    <span key={idx} className="v-tab-pill">
                      <FiCheck size={13} /> {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="v-tab-right">
                <div className="v-terminal-box">
                  <div className="v-term-head">
                    <span className="v-term-dot"></span>
                    <span>SYSTEM COMMAND</span>
                  </div>
                  <pre className="v-term-code">
                    <code>{sourceData[activeSourceTab].snippet}</code>
                  </pre>
                  <div className="v-term-foot">
                    <span className="v-pulse-dot"></span> Ready to process
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="before-after" className="v-diff-section">
        <div className="v-container">
          <div className="v-section-mast canvas-reveal">
            <span className="v-mono-index">[ 04. BEFORE AND AFTER ]</span>
            <h2>Your messy file vs your cleaned output.</h2>
          </div>

          <div className="v-diff-monolith canvas-reveal">
            <div className="v-diff-side v-diff-left">
              <div className="v-diff-tag">
                <span className="v-indicator v-ind-red"></span> What you upload
              </div>
              <ul className="v-diff-lines">
                <li>
                  <span className="v-line-no">01</span>
                  <span>Mixed date styles (12/04 alongside 2023-04-12)</span>
                </li>
                <li>
                  <span className="v-line-no">02</span>
                  <span>Repeated entries from re-imported batches</span>
                </li>
                <li>
                  <span className="v-line-no">03</span>
                  <span>Spelling mistakes (&quot;macbok air&quot;)</span>
                </li>
                <li>
                  <span className="v-line-no">04</span>
                  <span>Empty cells where revenue was missed</span>
                </li>
              </ul>
            </div>

            <div className="v-diff-divider">
              <FiArrowRight size={20} />
            </div>

            <div className="v-diff-side v-diff-right">
              <div className="v-diff-tag">
                <span className="v-indicator v-ind-blue"></span> What you get back
              </div>
              <ul className="v-diff-lines">
                <li>
                  <span className="v-line-no">01</span>
                  <span>All dates organized into one uniform format</span>
                </li>
                <li>
                  <span className="v-line-no">02</span>
                  <span>Duplicate rows cleaned with changes logged</span>
                </li>
                <li>
                  <span className="v-line-no">03</span>
                  <span>Product names corrected to &quot;MacBook Air&quot;</span>
                </li>
                <li>
                  <span className="v-line-no">04</span>
                  <span>Gaps filled safely so chart averages stay accurate</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="v-matrix-section">
        <div className="v-container">
          <div className="v-section-mast canvas-reveal">
            <span className="v-mono-index">[ 05. TIME SAVED ]</span>
            <h2>Manual spreadsheets vs VGlytics.</h2>
          </div>

          <div className="v-matrix-table canvas-reveal">
            <div className="v-table-row v-table-head">
              <div>TASK</div>
              <div>MANUAL WAY</div>
              <div>WITH VGLYTICS</div>
            </div>

            <div className="v-table-row">
              <div className="v-cell-task">Cleaning a messy file</div>
              <div className="v-cell-neg">30 to 60 minutes every time</div>
              <div className="v-cell-pos">Done in seconds on upload</div>
            </div>

            <div className="v-table-row">
              <div className="v-cell-task">Making charts</div>
              <div className="v-cell-neg">Manual pivot tables and formulas</div>
              <div className="v-cell-pos">Created automatically from questions</div>
            </div>

            <div className="v-table-row">
              <div className="v-cell-task">Finding the reason (Why?)</div>
              <div className="v-cell-neg">Checking rows one by one</div>
              <div className="v-cell-pos">Clear written explanations on demand</div>
            </div>

            <div className="v-table-row">
              <div className="v-cell-task">Predicting next month</div>
              <div className="v-cell-neg">Guesswork or complex calculations</div>
              <div className="v-cell-pos">Automated trend forecasts</div>
            </div>

            <div className="v-table-row">
              <div className="v-cell-task">Skill required</div>
              <div className="v-cell-neg">Advanced Excel formulas or SQL</div>
              <div className="v-cell-pos">Everyday English words</div>
            </div>
          </div>
        </div>
      </section>

      <section className="v-trust-section">
        <div className="v-container">
          <div className="v-section-mast canvas-reveal">
            <span className="v-mono-index">[ 06. SECURITY ]</span>
            <h2>Your data stays private.</h2>
          </div>

          <div className="v-trust-trio canvas-reveal">
            <div className="v-trust-block">
              <RiLockPasswordLine size={24} className="v-trust-ico" />
              <h4>Encrypted Data</h4>
              <p>
                Your files and database links are protected with encryption at every step.
              </p>
            </div>

            <div className="v-trust-block">
              <RiShieldFlashLine size={24} className="v-trust-ico" />
              <h4>Private Processing</h4>
              <p>
                Your numbers are used only to answer your questions and are never shared.
              </p>
            </div>

            <div className="v-trust-block">
              <RiTimeLine size={24} className="v-trust-ico" />
              <h4>Role Permissions</h4>
              <p>
                Admins and team members get separate logins so sensitive data stays safe.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="v-final-section">
        <div className="v-container">
          <div className="v-terminal-banner canvas-reveal">
            <div className="v-banner-left">
              <span className="v-mono-index">[ TRY THE DEMO ]</span>
              <h2>Ready to see what your data tells you?</h2>
              <p>Upload a file you already have and view your first clean insight in under a minute.</p>
            </div>
            <a href="/signup" className="v-btn-primary">
              Launch Demo
              <FiArrowRight size={17} />
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;