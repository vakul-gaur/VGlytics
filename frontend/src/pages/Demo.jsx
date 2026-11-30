
import {
  FiArrowRight,
  FiPlay,
  FiDatabase,
  FiTrendingUp,
  FiMessageCircle,
  FiCheckCircle,
  FiZap,
  FiBarChart2,
} from "react-icons/fi";

import { Link, useNavigate } from "react-router-dom";
import "./Demo.css";

const SAMPLE_DATASETS = [
  {
    id: "ecom",
    name: "E-Commerce Orders",
    file: "ecommerce_sales_2026.csv",
    size: "1,240 rows",
    badge: "Most Popular",

    samplePreview: {
      filename: "ecommerce_sales_2026.csv",
      rows: 1240,

      raw_data: [
        { Category: "Electronics", Month: "Jan", Revenue: 48000, Units: 410, Profit: 12400 },
        { Category: "Fashion", Month: "Jan", Revenue: 26000, Units: 580, Profit: 6200 },
        { Category: "Home Decor", Month: "Feb", Revenue: 19000, Units: 240, Profit: 4100 },
        { Category: "Beauty", Month: "Feb", Revenue: 14500, Units: 310, Profit: 3800 },
        { Category: "Sports", Month: "Mar", Revenue: 18200, Units: 290, Profit: 4900 },
        { Category: "Electronics", Month: "Apr", Revenue: 62000, Units: 520, Profit: 16800 },
        { Category: "Fashion", Month: "May", Revenue: 34000, Units: 690, Profit: 8100 },
        { Category: "Home Decor", Month: "Jun", Revenue: 28000, Units: 340, Profit: 6900 },
      ],

      summary: {
        headline: "Online Store Annual Performance",
        top_insight: "Electronics drove 42% of revenue with peak orders in Q2.",
        risk: "Return rates on Fashion items rose by 14% last month.",

        key_metrics: [
          { label: "Total Revenue", value: "$412,800", trend: "up", delta: "+18%" },
          { label: "Average Order", value: "$84.50", trend: "up", delta: "+5.2%" },
          { label: "Returned Items", value: "3.2%", trend: "down", delta: "-0.8%" },
        ],

        suggested_questions: [
          "Which product category makes the highest profit margin?",
          "Show monthly sales trend across categories.",
          "What is the average order volume per month?",
          "Which month had the highest sales growth?",
        ],
      },
    },
  },

  {
    id: "saas",
    name: "SaaS Subscriptions",
    file: "monthly_recurring_rev.xlsx",
    size: "840 rows",
    badge: "B2B Tech",

    samplePreview: {
      filename: "monthly_recurring_rev.xlsx",
      rows: 840,

      raw_data: [
        { Plan: "Enterprise", Quarter: "Q1", MRR: 42000, Accounts: 85, Churn: 1.1 },
        { Plan: "Professional", Quarter: "Q1", MRR: 28000, Accounts: 190, Churn: 1.8 },
        { Plan: "Starter", Quarter: "Q2", MRR: 14000, Accounts: 340, Churn: 2.9 },
        { Plan: "Enterprise", Quarter: "Q2", MRR: 49000, Accounts: 98, Churn: 0.9 },
        { Plan: "Professional", Quarter: "Q3", MRR: 33000, Accounts: 215, Churn: 1.4 },
        { Plan: "Custom", Quarter: "Q3", MRR: 19500, Accounts: 24, Churn: 0.5 },
      ],

      summary: {
        headline: "Software Subscriptions & Retention",
        top_insight: "Enterprise tier customer lifetime value doubled this year.",
        risk: "Starter plan churn increased by 2.1% after price change.",

        key_metrics: [
          { label: "Monthly MRR", value: "$94,200", trend: "up", delta: "+24%" },
          { label: "Net Churn", value: "1.2%", trend: "down", delta: "-0.4%" },
          { label: "Active Seats", value: "12,450", trend: "up", delta: "+310" },
        ],

        suggested_questions: [
          "What is the renewal rate for Enterprise accounts?",
          "How many customers upgraded to Professional this quarter?",
          "Which plan has the highest churn rate?",
          "What is the total MRR by subscription plan?",
        ],
      },
    },
  },

  {
    id: "marketing",
    name: "Ad Campaigns",
    file: "ad_spend_conversions.csv",
    size: "620 rows",
    badge: "Marketing",

    samplePreview: {
      filename: "ad_spend_conversions.csv",
      rows: 620,

      raw_data: [
        { Channel: "Google Search", Week: "W1", Spend: 12400, Leads: 1840, CPL: 6.74 },
        { Channel: "LinkedIn", Week: "W1", Spend: 8200, Leads: 920, CPL: 8.91 },
        { Channel: "Instagram", Week: "W2", Spend: 4800, Leads: 680, CPL: 7.05 },
        { Channel: "YouTube", Week: "W2", Spend: 3000, Leads: 400, CPL: 7.50 },
        { Channel: "Google Search", Week: "W3", Spend: 13900, Leads: 2100, CPL: 6.61 },
        { Channel: "LinkedIn", Week: "W4", Spend: 9100, Leads: 1040, CPL: 8.75 },
      ],

      summary: {
        headline: "Paid Media Channel ROI",
        top_insight: "Google Search ads generated 3.4x return on spend.",
        risk: "Instagram cost per click spiked 28% over the weekend.",

        key_metrics: [
          { label: "Total Ad Spend", value: "$28,400", trend: "neutral", delta: "0%" },
          { label: "New Leads", value: "3,840", trend: "up", delta: "+12%" },
          { label: "Cost Per Lead", value: "$7.39", trend: "down", delta: "-$1.20" },
        ],

        suggested_questions: [
          "Which campaign brought the cheapest leads?",
          "Compare conversion rates across platforms.",
          "What is the average spend per channel?",
          "Which channel delivered the highest total leads?",
        ],
      },
    },
  },
];

const PREVIEW_QUESTIONS = [
  {
    tag: "Revenue Analysis",
    q: "Which product generated the highest revenue last month?",
  },
  {
    tag: "Sales Performance",
    q: "Are our expenses growing faster than our sales?",
  },
  {
    tag: "Data Quality",
    q: "Show me all transactions with missing customer addresses.",
  },
  {
    tag: "Predictive Analytics",
    q: "What is the expected revenue for next quarter?",
  },
];

export default function Demo() {
  const navigate = useNavigate();

  const handleDatasetSelect = (sample) => {
    navigate("/dashboard", {
      state: {
        fileMeta: sample.samplePreview,
        isDemo: true,
      },
    });
  };

  return (
    <main className="demo-page">
      <section className="demo-hero">
        <div className="demo-container">

          <div className="demo-hero-content">

            <span className="demo-eyebrow">
              <FiZap /> INTERACTIVE PRODUCT DEMO
            </span>

            <h1>
              Explore your data.
              <br />
              <span>Discover what's possible.</span>
            </h1>

            <p>
              Don't have a dataset ready? No problem. Explore VGlytics
              with our sample business datasets and experience how raw
              data becomes clear insights, interactive dashboards, and
              smarter decisions.
            </p>

            <div className="demo-hero-points">
              <span><FiCheckCircle /> No file upload required</span>
              <span><FiCheckCircle /> Ready-to-explore datasets</span>
              <span><FiCheckCircle /> Instant dashboard preview</span>
            </div>

            <a href="#sample-datasets" className="demo-primary-btn">
              Explore sample datasets <FiArrowRight />
            </a>

          </div>

          <div className="demo-hero-visual">
            <div className="demo-preview-card">
              <div className="demo-preview-header">
                <div>
                  <span className="demo-preview-label">
                    VGlytics overview
                  </span>
                  <h3>Business Performance</h3>
                </div>

                <span className="demo-live-status">
                  Demo Preview
                </span>
              </div>

              <div className="demo-preview-metrics">

                <div>
                  <span>Total Revenue</span>
                  <strong>$412.8K</strong>
                  <small>↑ 18% growth</small>
                </div>

                <div>
                  <span>Orders</span>
                  <strong>1,240</strong>
                  <small>Sample records</small>
                </div>

              </div>

              <div className="demo-chart-area">

                <div className="demo-chart-heading">
                  <span>Revenue overview</span>
                  <span>Jan – Jun</span>
                </div>

                <div className="demo-chart-bars">
                  {[35, 52, 43, 72, 58, 90, 68, 100, 76, 88, 65, 95].map(
                    (height, index) => (
                      <div
                        key={index}
                        className="demo-chart-bar"
                        style={{ height: `${height}%` }}
                      />
                    )
                  )}
                </div>

                <div className="demo-chart-months">
                  <span>Jan</span>
                  <span>Feb</span>
                  <span>Mar</span>
                  <span>Apr</span>
                  <span>May</span>
                  <span>Jun</span>
                </div>

              </div>

              <div className="demo-ai-insight">
                <span>
                  <FiZap /> AI GENERATED INSIGHT
                </span>

                <p>
                  Revenue is showing positive growth, with Electronics
                  contributing the largest share of sales.
                </p>
              </div>

            </div>

            <div className="demo-floating-note">
              <FiTrendingUp />

              <div>
                <strong>18% Growth</strong>
                <span>Business performance</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* SAMPLE DATASETS */}
      <section
        className="demo-datasets-section"
        id="sample-datasets"
      >
        <div className="demo-container">

          <div className="demo-section-heading">
            <span className="demo-section-label">
              CHOOSE YOUR DATASET
            </span>

            <h2>Start exploring with sample business data</h2>

            <p>
              Choose a dataset that matches your business domain.
              Each sample comes with prepared data, key metrics,
              insights, and questions to explore.
            </p>
          </div>

          <div className="demo-dataset-grid">

            {SAMPLE_DATASETS.map((sample) => (
              <article
                className="demo-dataset-card"
                key={sample.id}
              >

                <div className="demo-card-top">
                  <span className="demo-dataset-badge">
                    {sample.badge}
                  </span>

                  <span className="demo-dataset-size">
                    {sample.size}
                  </span>
                </div>

                <div className="demo-dataset-icon">
                  {sample.id === "ecom" && <FiDatabase />}
                  {sample.id === "saas" && <FiTrendingUp />}
                  {sample.id === "marketing" && <FiBarChart2 />}
                </div>

                <h3>{sample.name}</h3>

                <p className="demo-dataset-description">
                  {sample.id === "ecom" &&
                    "Explore sales performance, product categories, revenue trends, and order insights."}

                  {sample.id === "saas" &&
                    "Analyze subscription revenue, customer retention, active accounts, and churn."}

                  {sample.id === "marketing" &&
                    "Understand advertising performance, campaign spending, leads, and acquisition costs."}
                </p>

                <div className="demo-file-info">
                  <FiDatabase />
                  <span>{sample.file}</span>
                </div>

                <button
                  type="button"
                  className="demo-explore-btn"
                  onClick={() => handleDatasetSelect(sample)}
                >
                  <FiPlay size={14} />
                  Explore Demo Dashboard
                  <FiArrowRight size={15} />
                </button>

              </article>
            ))}

          </div>

          <p className="demo-note">
            <FiCheckCircle />
            These are sample datasets created for demonstration purposes.
            Your personal files are not required.
          </p>

        </div>
      </section>

      <section className="demo-cta-section">
        <div className="demo-container">

          <div className="demo-cta">

            <div>
              <span className="demo-section-label">
                READY TO GET STARTED?
              </span>

              <h2>Now make your own data work for you.</h2>

              <p>
                Move beyond sample datasets. Upload your own business
                data and start discovering insights that matter.
              </p>
            </div>

            <Link
              to="/getstarted"
              className="demo-primary-btn"
            >
              Get Started <FiArrowRight />
            </Link>

          </div>
        </div>
      </section>

    </main>
  );
}