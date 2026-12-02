import React from "react";
import {
  ShieldCheck,
  Globe,
  Search,
  Bug,
  Lock,
  Zap,
  BarChart3,
  FileSearch,
  Network,
  KeyRound,
  Activity,
  Server,
  ArrowRight,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";
import "./Features.css";
import { useNavigate } from "react-router-dom";

const features = [
  {
    icon: Globe,
    title: "Web Application Testing",
    description:
      "Perform comprehensive security assessments against web applications and identify vulnerabilities across your attack surface.",
    tags: ["OWASP", "Web Security"],
  },
  {
    icon: Search,
    title: "Deep Security Scanning",
    description:
      "Crawl applications deeply and analyze pages, endpoints, forms and application behavior to uncover hidden security issues.",
    tags: ["Deep Scan", "Crawler"],
  },
  {
    icon: Bug,
    title: "Vulnerability Detection",
    description:
      "Detect common application security vulnerabilities and classify findings based on their severity and potential impact.",
    tags: ["Detection", "CVE"],
  },
  {
    icon: Lock,
    title: "Authentication Testing",
    description:
      "Test authenticated applications using credentials, cookies and session-based authentication workflows.",
    tags: ["Session", "Auth"],
  },
  {
    icon: Network,
    title: "API Security Testing",
    description:
      "Test REST APIs with different HTTP methods, payloads and authentication mechanisms to identify API security weaknesses.",
    tags: ["REST API", "Endpoints"],
  },
  {
    icon: KeyRound,
    title: "Session Security",
    description:
      "Analyze authentication sessions, cookies and security controls to identify weaknesses in session management.",
    tags: ["Cookies", "Sessions"],
  },
  {
    icon: Activity,
    title: "Real-Time Scan Console",
    description:
      "Monitor scan activity in real time with live status updates, discovered endpoints and security findings.",
    tags: ["Live", "Monitoring"],
  },
  {
    icon: BarChart3,
    title: "Security Risk Scoring",
    description:
      "Understand your application's security posture with risk scores, severity distributions and security metrics.",
    tags: ["Risk Score", "Analytics"],
  },
  {
    icon: FileSearch,
    title: "Detailed Security Reports",
    description:
      "Generate structured reports containing vulnerabilities, severity, evidence, impact and remediation information.",
    tags: ["Reports", "Evidence"],
  },
  {
    icon: Server,
    title: "Infrastructure Assessment",
    description:
      "Analyze exposed infrastructure, services and server information to identify potential security risks.",
    tags: ["Infrastructure", "Services"],
  },
  {
    icon: Zap,
    title: "Parallel Testing",
    description:
      "Run multiple security checks efficiently to reduce testing time and accelerate security assessments.",
    tags: ["Fast", "Parallel"],
  },
  {
    icon: ShieldCheck,
    title: "Security-First Architecture",
    description:
      "Designed with security-focused workflows to help security teams continuously identify and prioritize risks.",
    tags: ["Secure", "Enterprise"],
  },
];

const stats = [
  { value: "12+", label: "Security Modules" },
  { value: "50+", label: "Security Checks" },
  { value: "24/7", label: "Monitoring Ready" },
  { value: "OWASP", label: "Security Focused" },
];

function Features() {

    const navigate = useNavigate();

  return (
    <div className="features-page">
      {/* Background effects */}
      <div className="features-grid-bg" />
      <div className="glow glow-one" />
      <div className="glow glow-two" />

      {/* Hero */}
      <section className="features-hero">
        <div className="hero-badge">
          <span className="badge-dot" />
          SECURITY PLATFORM
        </div>

        <h1>
          Powerful tools for
          <span> modern security testing</span>
        </h1>

        <p>
          Discover vulnerabilities, analyze attack surfaces and strengthen
          your applications with a powerful security testing platform built
          for modern security teams.
        </p>

        <div className="hero-actions">
          <button onClick={()=>navigate("/")} className="secondary-btn">
           <ArrowLeft size={17} /> Back To Home
          </button>

          <button onClick={()=>navigate("/deep_sentry_scan")} className="primary-btn">
            Start Scanning
            <ArrowRight size={17} />
          </button>

        </div>
      </section>

      {/* Stats */}
      <section className="stats-wrapper">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-label">{stat.label}</div>
          </div>
        ))}
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="section-heading">
          <div className="section-eyebrow">
            <ShieldCheck size={15} />
            PLATFORM CAPABILITIES
          </div>

          <h2>
            Everything you need to
            <span> find security weaknesses</span>
          </h2>

          <p>
            A complete toolkit for application security testing, vulnerability
            discovery and security assessment.
          </p>
        </div>

        <div className="feature-grid">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <article className="feature-card" key={feature.title}>
                <div className="feature-number">
                  {String(index + 1).padStart(2, "0")}
                </div>

                <div className="feature-icon">
                  <Icon size={22} strokeWidth={1.8} />
                </div>

                <h3>{feature.title}</h3>

                <p>{feature.description}</p>

                <div className="feature-tags">
                  {feature.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>

                <div className="card-arrow">
                  <ArrowRight size={16} />
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Security workflow */}
      <section className="workflow-section">
        <div className="workflow-content">
          <div className="section-eyebrow">
            <Activity size={15} />
            SECURITY WORKFLOW
          </div>

          <h2>
            From discovery to
            <span> actionable insights</span>
          </h2>

          <p>
            Turn complex security testing into a simple workflow. Discover
            assets, scan applications, analyze vulnerabilities and prioritize
            remediation.
          </p>

          <div className="workflow-list">
            {[
              "Discover application attack surface",
              "Run automated security tests",
              "Analyze vulnerabilities and evidence",
              "Prioritize findings by severity",
              "Generate actionable security reports",
            ].map((item) => (
              <div className="workflow-item" key={item}>
                <CheckCircle2 size={18} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="workflow-visual">
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dots">
                <span />
                <span />
                <span />
              </div>

              <div className="terminal-title">
                security-console
              </div>
            </div>

            <div className="terminal-body">
              <div>
                <span className="terminal-green">●</span>{" "}
                Initializing security scan...
              </div>

              <div>
                <span className="terminal-green">✓</span>{" "}
                Target discovered
              </div>

              <div>
                <span className="terminal-green">✓</span>{" "}
                42 endpoints discovered
              </div>

              <div>
                <span className="terminal-yellow">!</span>{" "}
                7 potential vulnerabilities
              </div>

              <div>
                <span className="terminal-red">●</span>{" "}
                2 high severity findings
              </div>

              <div>
                <span className="terminal-green">✓</span>{" "}
                Security analysis complete
              </div>

              <div className="terminal-cursor">
                _
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="features-cta">
        <div className="cta-icon">
          <ShieldCheck size={28} />
        </div>

        <h2>Ready to strengthen your application security?</h2>

        <p>
          Start scanning your applications and discover security issues before
          attackers do.
        </p>

        <button className="primary-btn">
          Launch Security Scanner
          <ArrowRight size={17} />
        </button>
      </section>
    </div>
  );
}

export default Features;