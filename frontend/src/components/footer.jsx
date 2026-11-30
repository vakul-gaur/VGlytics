import { FiGithub, FiLinkedin, FiTwitter } from "react-icons/fi";
import { BsCpuFill } from "react-icons/bs";

import "./Footer.css";

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="v-footer-root">
      <div className="v-footer-container">
        <div className="v-footer-top">
          <div className="v-footer-brand">
            <a href="#home" className="v-footer-logo">
              <div className="v-footer-icon">
                <BsCpuFill size={15} />
              </div>
              <span className="v-footer-title">VGlytics</span>
            </a>
            <p className="v-footer-desc">
              AI-powered business intelligence system designed to turn raw data
              into clean decisions without the spreadsheet headache.
            </p>
            <div className="v-footer-social">
              <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub">
                <FiGithub size={16} />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <FiLinkedin size={16} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FiTwitter size={16} />
              </a>
            </div>
          </div>

          <div className="v-footer-col">
            <h4>Explore</h4>
            <a href="#how-it-works">How It Works</a>
            <a href="#features">Features</a>
            <a href="#data-sources">Data Sources</a>
            <a href="#before-after">Before &amp; After</a>
          </div>

          <div className="v-footer-col">
            <h4>Platform</h4>
            <a href="/signup">Try Demo</a>
            <a href="/login">Sign In</a>
            <a href="#home">Architecture</a>
          </div>

          <div className="v-footer-col">
            <h4>Project Info</h4>
            <p className="v-footer-note">
              Designed as a modern decision support system for business analytics.
            </p>
          </div>
        </div>

        <div className="v-footer-bottom">
          <span>&copy; {year} VGlytics. All rights reserved.</span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;