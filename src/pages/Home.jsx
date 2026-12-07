import React, { useEffect, useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import "./Home.css";
import score from '../static/images/score.png'

const API_BASE = import.meta.env.VITE_API_BASE || "https://15.135.70.160";

const Home = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [loading,setLoadingUser] = useState(false);

  
    useEffect(() => {
      const checkUser = async () => {
        try {
          const response = await fetch(`${API_BASE}/api/auth/me`, {
            method: "GET",
            credentials: "include",
            headers: {
              "Content-Type": "application/json",
            },
          });

          if (!response.ok) {
            setUser(null);
            return;
          }

          const data = await response.json();

          // console.log("Logged-in user:", data);

          setUser(data);
        } catch (error) {
          console.error("Auth check failed:", error);
          setUser(null);
        } finally {
          setLoadingUser(false);
        }
      };

      checkUser();
    }, []);

  return (
    <div className="home-page">
      <header className="navbar">
        <div className="nav-container">

          <div className="brand" onClick={() => navigate("/")}>
            <div className="brand-icon">
              <span>⌁</span>
            </div>

            <div>
              <div className="brand-name">
                DeepSecure
              </div>
              <div className="brand-subtitle">
                APPLICATION SECURITY PLATFORM
              </div>
            </div>
          </div>


        <nav className="nav-links">
            <button onClick={() => navigate("/sql_map_tool")}>
                SQLMap Tool
            </button>

            <button onClick={() => navigate("/api_security")}>
                API Testing
            </button>

            <button onClick={() => navigate("/features")}>
                Features
            </button>

            <button onClick={() => navigate("/about_us")}>
                About Us
            </button>
        </nav>

          <button
              className="login-btn"
              onClick={() => navigate(user ? "/deep_sentry_scan" : "/login")}
            >
              {user ? (
                <>
                  {user.username}
                  <span>→</span>
                </>
              ) : (
                <>
                  Login
                  <span>→</span>
                </>
              )}
            </button>

        </div>
      </header>


      {/* ================= HERO ================= */}
      <section className="hero">

        <div className="hero-grid"></div>

        <div className="hero-content">

          <div className="status-pill">
            <span className="status-dot"></span>
            ADVANCED WEB APPLICATION SECURITY
          </div>

          <h1>
            Discover vulnerabilities
            <br />

            <span className="gradient-text">
              before attackers do.
            </span>
          </h1>

          <p className="hero-description">
            A comprehensive web application security auditing platform
            designed to identify vulnerabilities, misconfigurations,
            security weaknesses and technology exposure across modern
            web applications.
          </p>

          <div className="hero-actions">

            <button
              className="primary-btn"
              onClick={() => navigate(user ? "/deep_sentry_scan" : "/login")}
            >
              {user ? (
                <>
                  Start Security Audit
                  <span>→</span>
                </>
              ) : (
                <>
                  Start Security Audit
                  <span>→</span>
                </>
              )}
            </button>

            <a
              href="#methodology"
              className="secondary-btn"
            >
              Explore Platform
            </a>

          </div>

          <div className="hero-note">
            <span>✓</span>
            Automated security analysis
            <span className="separator">•</span>
            <span>✓</span>
            Evidence-based findings
            <span className="separator">•</span>
            <span>✓</span>
            Detailed remediation guidance
          </div>

        </div>


        {/* ================= SCANNER VISUAL ================= */}
        <div className="hero-visual">

          <div className="scanner-card">

            <div className="scanner-header">

              <div className="window-controls">
                <span></span>
                <span></span>
                <span></span>
              </div>

              <div className="scanner-title">
                SECURITY SCAN
              </div>

              <div className="live-indicator">
                <span></span>
                LIVE
              </div>

            </div>


            <div className="scanner-body">

              <div className="target-row">

                <div>
                  <div className="target-label">
                    TARGET APPLICATION
                  </div>

                  <div className="target-url">
                    https://application.example
                  </div>
                </div>

                <div className="scan-status">
                  ANALYZING
                </div>

              </div>


              <div className="scan-progress">

                <div className="progress-label">
                  <span>Security analysis</span>
                  <span>78%</span>
                </div>

                <div className="progress-track">
                  <div className="progress-value"></div>
                </div>

              </div>


              <div className="scan-checks">

                <div className="check-row completed">
                  <span className="check-icon">✓</span>
                  <span>HTTP Security Headers</span>
                  <span className="check-result">
                    COMPLETE
                  </span>
                </div>

                <div className="check-row completed">
                  <span className="check-icon">✓</span>
                  <span>TLS / SSL Configuration</span>
                  <span className="check-result">
                    COMPLETE
                  </span>
                </div>

                <div className="check-row completed">
                  <span className="check-icon">✓</span>
                  <span>Technology Detection</span>
                  <span className="check-result">
                    COMPLETE
                  </span>
                </div>

                <div className="check-row warning">
                  <span className="check-icon">!</span>
                  <span>Configuration Analysis</span>
                  <span className="check-result warning-text">
                    2 ISSUES
                  </span>
                </div>

                <div className="check-row scanning">
                  <span className="scan-icon"></span>
                  <span>Application Security Tests</span>
                  <span className="check-result">
                    SCANNING
                  </span>
                </div>

              </div>


              <div className="scanner-footer">

                <div>
                  <span className="mini-label">
                    REQUESTS
                  </span>
                  <strong>1,284</strong>
                </div>

                <div>
                  <span className="mini-label">
                    ENDPOINTS
                  </span>
                  <strong>47</strong>
                </div>

                <div>
                  <span className="mini-label">
                    FINDINGS
                  </span>
                  <strong className="warning-number">
                    04
                  </strong>
                </div>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= TRUST BAR ================= */}
      <section className="trust-section">

        <div className="trust-item">
          <strong>PASSIVE</strong>
          <span>RECONNAISSANCE</span>
        </div>

        <div className="trust-line"></div>

        <div className="trust-item">
          <strong>ACTIVE</strong>
          <span>SECURITY TESTING</span>
        </div>

        <div className="trust-line"></div>

        <div className="trust-item">
          <strong>EVIDENCE</strong>
          <span>BASED FINDINGS</span>
        </div>

        <div className="trust-line"></div>

        <div className="trust-item">
          <strong>RISK</strong>
          <span>PRIORITIZATION</span>
        </div>

      </section>


      {/* ================= FEATURES ================= */}
      <section
        className="features-section"
        id="features"
      >

        <div className="section-heading">

          <div className="section-tag">
            PLATFORM CAPABILITIES
          </div>

          <h2>
            Security analysis,
            <br />
            <span>built for modern applications.</span>
          </h2>

          <p>
            Analyze your application's security posture across
            multiple layers using automated security checks and
            evidence-driven vulnerability analysis.
          </p>

        </div>


        <div className="feature-grid">

          <Feature
            number="01"
            icon="◈"
            title="Web Application Audit"
            description="Analyze application behavior, endpoints, responses, security controls and common vulnerability patterns."
          />

          <Feature
            number="02"
            icon="⌘"
            title="API Security Audit"
            description="Evaluate APIs for authentication, authorization, configuration and common API security weaknesses."
          />

          <Feature
            number="03"
            icon="◇"
            title="Security Headers"
            description="Inspect HTTP security headers including CSP, HSTS, X-Frame-Options, CORS and more."
          />

          <Feature
            number="04"
            icon="◉"
            title="Technology Detection"
            description="Identify exposed web servers, frameworks, platforms and technology fingerprints."
          />

          <Feature
            number="05"
            icon="△"
            title="TLS / SSL Analysis"
            description="Review certificate validation, TLS configuration and publicly exposed transport information."
          />

          <Feature
            number="06"
            icon="▣"
            title="Risk-Based Reporting"
            description="Convert technical findings into prioritized security risks with evidence and remediation guidance."
          />

        </div>

      </section>


      {/* ================= METHODOLOGY ================= */}
      <section
        className="methodology-section"
        id="methodology"
      >

        <div className="methodology-content">
          <img style={{width:700,height:410}} src={score} alt="score Logo" />
        </div>

        <div className="methodology-content">

          <div className="section-tag">
            AUDIT METHODOLOGY
          </div>

          <h2>
            From discovery
            <br />
            <span>to actionable intelligence.</span>
          </h2>

          <p>
            A modern security audit should not simply produce a list
            of alerts. It should understand the application,
            collect evidence and provide security teams with
            actionable remediation guidance.
          </p>


            <button
              className="outline-btn"
              onClick={() => navigate(user ? "/deep_sentry_scan" : "/login")}
            >
              {user ? (
                <>
                  Run Your First Audit →
                  <span>→</span>
                </>
              ) : (
                <>
                  Run Your First Audit →
                  <span>→</span>
                </>
              )}
            </button>

        </div>


        {/* <div className="methodology-content">

          <MethodStep
            number="01"
            title="Discover"
            text="Identify application surface, endpoints, technologies and security controls."
          />

          <MethodStep
            number="02"
            title="Analyze"
            text="Evaluate responses, configurations and application behavior."
          />

          <MethodStep
            number="03"
            title="Validate"
            text="Correlate signals and validate findings to reduce false positives."
          />

          <MethodStep
            number="04"
            title="Report"
            text="Generate prioritized findings with evidence and remediation guidance."
          /> 

        </div> */}

      </section>


      {/* ================= COVERAGE ================= */}
      <section
        className="coverage-section"
        id="coverage"
      >

        <div className="coverage-grid">

          <Coverage
            title="Application"
            items={[
              "Authentication",
              "Authorization",
              "Input Validation",
              "Session Security",
              "Error Handling",
            ]}
          />

          <Coverage
            title="Network"
            items={[
              "TLS / SSL",
              "HTTP Configuration",
              "CORS",
              "Security Headers",
              "Server Exposure",
            ]}
          />

          <Coverage
            title="API"
            items={[
              "API Endpoints",
              "Authentication",
              "Access Control",
              "HTTP Methods",
              "Response Analysis",
            ]}
          />

          <Coverage
            title="Technology"
            items={[
              "Web Server",
              "Framework",
              "CMS",
              "Libraries",
              "Version Exposure",
            ]}
          />

        </div>

      </section>


      {/* ================= CTA ================= */}
      {/* <section className="cta-section">

        <div className="cta-glow"></div>

        <div className="cta-content">

          <div className="section-tag">
            BEGIN SECURITY ASSESSMENT
          </div>

          <h2>
            Know your application's
            <br />
            <span>security posture.</span>
          </h2>

          <p>
            Start a comprehensive web application security audit
            and turn security signals into actionable findings.
          </p>

          <button
            className="primary-btn large"
            onClick={() => navigate("/login")}
          >
            Login to Start Audit
            <span>→</span>
          </button>

        </div>

      </section> */}


      {/* ================= FOOTER ================= */}
      <footer
        className="footer"
        id="about"
      >
        <div className="footer-main">

          <div className="footer-brand">

            <div className="brand-icon small">
              <span>⌁</span>
            </div>

            <div>
              <div className="brand-name">
                DeepSecure
              </div>


              <div className="brand-subtitle">
                APPLICATION SECURITY PLATFORM
              </div>
            </div>

          </div>

          <p>
            Automated security auditing and vulnerability
            assessment for modern web applications.
          </p>

        </div>

        <div className="footer-bottom">
          <span>
            © 2026 WebSecure. Security Assessment Platform.
          </span>

          <span>
            Built for secure applications.
          </span>
        </div>

      </footer>

    </div>
  );
};


/* ============================================================
   COMPONENTS
============================================================ */

const Feature = ({
  number,
  icon,
  title,
  description,
}) => {

  return (
    <div className="feature-card">

      <div className="feature-top">

        <span className="feature-number">
          {number}
        </span>

        <span className="feature-icon">
          {icon}
        </span>

      </div>

      <h3>{title}</h3>

      <p>{description}</p>

      <div className="feature-arrow">
        →
      </div>

    </div>
  );
};


const MethodStep = ({
  number,
  title,
  text,
}) => {

  return (
    <div className="method-step">

      <div className="method-number">
        {number}
      </div>

      <div>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

    </div>
  );
};


const Coverage = ({
  title,
  items,
}) => {

  return (
    <div className="coverage-card">

      <div className="coverage-title">
        {title}
      </div>

      {items.map((item) => (
        <div
          className="coverage-item"
          key={item}
        >
          <span>✓</span>
          {item}
        </div>
      ))}

    </div>
  );
};


export default Home;