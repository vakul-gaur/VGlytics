import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { FiUploadCloud, FiFileText, FiDatabase, FiCheckCircle, FiAlertCircle, FiZap,
  FiShield, FiArrowRight, FiSearch, FiLock, FiCpu } from "react-icons/fi";
import { BsFileEarmarkSpreadsheet, BsFiletypeJson, BsStars } from "react-icons/bs";
import { api } from "../api";
import "./GetStarted.css";

const SUPPORTED_FORMATS = [
  {
    ext: "CSV",
    title: "CSV & Spreadsheets",
    icon: BsFileEarmarkSpreadsheet,
    desc: "Sales lists, lead reports, or transactional records."
  },
  {
    ext: "XLSX",
    title: "Excel Workbooks",
    icon: BsFileEarmarkSpreadsheet,
    desc: "Multi-tab workbooks with sheets and custom headers."
  },
  {
    ext: "PDF",
    title: "PDF Reports",
    icon: FiFileText,
    desc: "Invoices, balance sheets, and audit summaries."
  },
  {
    ext: "JSON",
    title: "JSON Payloads",
    icon: BsFiletypeJson,
    desc: "Webhooks, API logs, and nested data."
  }
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    title: "1. Upload Any File",
    desc: "Drop an Excel, CSV, PDF, or JSON file. No account setup or manual column mapping needed."
  },
  {
    step: "02",
    title: "2. Automatic Clean Up",
    desc: "Fixes missing values, cleans date formats, and strips out duplicate rows automatically."
  },
  {
    step: "03",
    title: "3. Ready Dashboards",
    desc: "Key metrics, summary cards, and interactive Power BI style charts are generated in seconds."
  },
  {
    step: "04",
    title: "4. Ask in Plain English",
    desc: "Ask any question like 'Who was our best client?' and get exact, cited numbers instantly."
  }
];

const PREVIEW_QUESTIONS = [
  { q: "Which product generated the highest revenue last month?", tag: "Top Performer" },
  { q: "Are our expenses growing faster than our sales?", tag: "Trend Check" },
  { q: "Show me all transactions with missing customer addresses.", tag: "Data Health" },
  { q: "What is the expected revenue for next quarter?", tag: "Forecast" }
];

export default function GetStarted({ onFileUploaded }) {
  const [dragging, setDragging] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [progress, setProgress] = useState(0);
  const fileRef = useRef(null);
  const navigate = useNavigate();

  const handleSuccess = (data) => {
    if (onFileUploaded) onFileUploaded(data);
    navigate("/dashboard", { state: { fileMeta: data } });
  };

  const handleUpload = async (file) => {
    if (!file) return;
    setError("");
    setUploading(true);
    setProgress(15);

    const formData = new FormData();
    formData.append("file", file);

    try {
      setProgress(40);
      const res = await api.post("/api/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        onUploadProgress: (e) => {
          if (e.total) {
            setProgress(40 + Math.round((e.loaded / e.total) * 45));
          }
        }
      });

      setProgress(95);
      setTimeout(() => {
        setProgress(100);
        setTimeout(() => handleSuccess(res.data), 350);
      }, 500);
    } catch (err) {
      setError(
        err.response?.data?.detail || "Upload failed. Please check if backend is running."
      );
      setUploading(false);
      setProgress(0);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragging(false);
    if (e.dataTransfer.files?.[0]) {
      handleUpload(e.dataTransfer.files[0]);
    }
  };

  return (
    <div className="v-ingest-root">
      <div className="v-ingest-glow" />

      <main className="v-container">
        <header className="v-ingest-head">
          <div className="v-badge-pill">
            <BsStars size={13} />
            <span>AI Powered Business Intelligence</span>
          </div>
          <h1 className="v-ingest-title">
            Turn messy files into <br />
            <span className="v-gradient-text">clear, executive decisions.</span>
          </h1>
          <p className="v-ingest-desc">
            No formulas or manual charting needed. Drop your business data to get clean tables, 
            interactive Power BI style dashboards, and instant answers in simple words.
          </p>
        </header>

        <div className="v-workbench-grid">
          <section className="v-portal-card">
            <div className="v-card-topbar">
              <span className="v-topbar-label">File Intake Station</span>
              <span className="v-status-live">Ready</span>
            </div>

            <div
              className={`v-drop-zone ${dragging ? "is-drag" : ""} ${uploading ? "is-busy" : ""}`}
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={handleDrop}
              onClick={() => !uploading && fileRef.current?.click()}
            >
              {uploading ? (
                <div className="v-progress-pane">
                  <div className="v-pulse-loader" />
                  <p className="v-pulse-text">Cleaning data and building charts...</p>
                  <div className="v-progress-track">
                    <div className="v-progress-fill" style={{ width: `${progress}%` }} />
                  </div>
                  <span className="v-progress-counter">{progress}% Completed</span>
                </div>
              ) : (
                <>
                  <div className="v-drop-icon">
                    <FiUploadCloud size={30} />
                  </div>
                  <h3 className="v-drop-headline">Drop your file here to start</h3>
                  <p className="v-drop-caption">or click to browse from computer (up to 25 MB)</p>

                  <div className="v-pill-row">
                    <span className="v-format-badge">.csv</span>
                    <span className="v-format-badge">.xlsx</span>
                    <span className="v-format-badge">.pdf</span>
                    <span className="v-format-badge">.json</span>
                  </div>
                </>
              )}
            </div>

            {error && (
              <div className="v-error-banner">
                <FiAlertCircle size={15} />
                <span>{error}</span>
              </div>
            )}

            <div className="v-format-matrix">
              {SUPPORTED_FORMATS.map((f) => (
                <div key={f.ext} className="v-format-node">
                  <f.icon className="v-node-ico" size={17} />
                  <div>
                    <span className="v-node-ext">{f.title}</span>
                    <p className="v-node-desc">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="v-future-card">
            <div className="v-card-topbar">
              <span className="v-topbar-label">Live Connection</span>
              <span className="v-status-upcoming">In Progress</span>
            </div>

            <div className="v-future-body">
              <div className="v-future-highlight">
                <div className="v-highlight-badge">
                  <FiDatabase size={13} />
                  <span>Next Major Feature</span>
                </div>
                <h3 className="v-future-title">Live Database Sync</h3>
                <p className="v-future-text">
                  No need to manually download or re-upload CSVs every month. Soon you can link 
                  your PostgreSQL, MySQL, or MongoDB database to refresh charts automatically.
                </p>
              </div>

              <div className="v-perks-title">What happens when you upload:</div>
              <div className="v-future-perks">
                <div className="v-perk-item">
                  <div className="v-perk-ico"><FiCheckCircle size={15} /></div>
                  <div>
                    <strong>Auto Cleaning:</strong> Fixes missing values, corrects typos, and standardizes dates.
                  </div>
                </div>
                <div className="v-perk-item">
                  <div className="v-perk-ico"><FiZap size={15} /></div>
                  <div>
                    <strong>Smart Dashboards:</strong> Generates bar, line, and pie charts matched to your numbers.
                  </div>
                </div>
                <div className="v-perk-item">
                  <div className="v-perk-ico"><FiShield size={15} /></div>
                  <div>
                    <strong>Full Privacy:</strong> Data is isolated to your current session and never stored permanently.
                  </div>
                </div>
              </div>
            </div>
          </aside>
        </div>

        <section className="v-section-block">
          <div className="v-section-head">
            <span className="v-section-chip">HOW IT WORKS</span>
            <h2 className="v-section-title">From raw spreadsheet to clear insights in 4 steps</h2>
          </div>

          <div className="v-pipeline-grid">
            {WORKFLOW_STEPS.map((step) => (
              <div key={step.step} className="v-pipeline-card">
                <span className="v-pipeline-number">{step.step}</span>
                <h3 className="v-pipeline-title">{step.title}</h3>
                <p className="v-pipeline-desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="v-section-block">
          <div className="v-section-head">
            <span className="v-section-chip">PLAIN ENGLISH QUESTIONS</span>
            <h2 className="v-section-title">Talk to your data like a business analyst</h2>
            <p className="v-section-desc">Ask real questions without writing complex SQL queries or Excel formulas.</p>
          </div>

          <div className="v-qa-grid">
            {PREVIEW_QUESTIONS.map((item, idx) => (
              <div key={idx} className="v-qa-card">
                <div className="v-qa-tag">
                  <FiSearch size={12} />
                  <span>{item.tag}</span>
                </div>
                <p className="v-qa-text">&quot;{item.q}&quot;</p>
              </div>
            ))}
          </div>
        </section>

        <section className="v-trust-banner">
          <div className="v-trust-item">
            <FiLock size={20} className="v-trust-ico" />
            <div>
              <h4>Private by Design</h4>
              <p>Your numbers are only used to answer your prompts and are never saved to public models.</p>
            </div>
          </div>
          <div className="v-trust-item">
            <FiCpu size={20} className="v-trust-ico" />
            <div>
              <h4>Local In-Memory Engine</h4>
              <p>High speed table calculations running in real-time without external delays.</p>
            </div>
          </div>
          <div className="v-trust-item">
            <FiCheckCircle size={20} className="v-trust-ico" />
            <div>
              <h4>100% Traceable Numbers</h4>
              <p>Every answer links straight back to the original row and column in your file.</p>
            </div>
          </div>
        </section>
      </main>

      <input
        ref={fileRef}
        type="file"
        accept=".csv,.xlsx,.xls,.pdf,.json"
        style={{ display: "none" }}
        onChange={(e) => handleUpload(e.target.files?.[0])}
      />
    </div>
  );
}