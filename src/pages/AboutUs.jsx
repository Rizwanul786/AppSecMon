import React from "react";

const BG_IMAGE = "/src/static/images/bg2.jpg";

const CONTENT = {
  brand: "SCANNING TOOLS",
  hero: {
    eyebrow: "ABOUT THE FOUNDER",
    title: "Technology should make work simpler.",
    text: "I'm Rizwanul Haque, a software developer focused on building useful, dependable digital solutions. Scanning Tools brings that mindset to scanning and information processing.",
    primaryCta: { label: "Back To Home", href: "/" },
    secondaryCta: { label: "WhatsApp me", href: "https://wa.me/918603275833" },
  },
  intro: {
    eyebrow: "THE STORY",
    title: "Built around a simple idea: solve real problems.",
    paragraphs: [
      "I began my journey in software development because I enjoy turning complex problems into practical and meaningful solutions. With 5+ years of professional experience in software development, I have worked across web applications, backend systems, REST APIs, database management, and application security, continuously strengthening my technical expertise and problem-solving abilities.",
        "Currently, I am working as a Senior Software Developer at Akiko Sherman Infotech Pvt. Ltd., serving as a development professional for the National Informatics Centre (NIC). My work involves developing and maintaining web-based applications, building backend solutions, integrating APIs, optimizing database operations, and delivering reliable technology solutions.",
    "That experience shaped the idea behind **Scanning Tools**: making it easier for individuals and teams to identify security issues, organize information, and work more efficiently. The goal is to reduce repetitive effort, simplify everyday workflows, and make practical security technology more accessible."
    ]
  },
  profile: {
    name: "Rizwanul Haque",
    role: "Founder · Full Stack Developer",
    summary: "I build backend systems and web applications, with a strong interest in practical AI-powered tools and application security.",
  },
  expertise: [
    "Python",
    "Django",
    "FastAPI",
    "REST APIs",
    "MySQL",
    "React",
    "AI & LLM applications",
    "RAG",
    "Application security",
  ],
  principles: [
    {
      number: "01",
      title: "Useful by design",
      text: "Start with the problem people need to solve, then make the solution clear and easy to use.",
    },
    {
      number: "02",
      title: "Reliable foundations",
      text: "Build with maintainability, performance, and security in mind — not as afterthoughts.",
    },
    {
      number: "03",
      title: "Always improving",
      text: "Learn from feedback, explore better approaches, and keep making the product more helpful.",
    },
  ],
  cta: {
    title: "Have a problem worth solving?",
    text: "Let's talk about how thoughtful technology can make your workflow simpler.",
    email: "rizwanulh35@gmail.com",
    phone: "8603275833",
    whatsapp: "https://wa.me/918603275833",
  },
};

export default function AboutUs() {
  const { hero, intro, profile, expertise, principles, cta } = CONTENT;

  return (
    <main className="st-about" style={{ "--bg-image": `url(${BG_IMAGE})` }}>
      <style>{css}</style>

      <header className="st-hero">
        <div className="st-wrap st-hero-grid">
          <div className="st-hero-copy">
            <p className="st-eyebrow">{CONTENT.brand} <span> / {hero.eyebrow}</span></p>
            <h1>{hero.title}</h1>
            <p className="st-lead">{hero.text}</p>
            <div className="st-actions">
              <a className="st-btn st-btn-primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </a>
              <a className="st-text-link" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label} <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className="st-visual" aria-label="Illustration of a document being scanned">
            <div className="st-visual-glow" />
            <div className="st-scan-frame">
              <div className="st-scan-top"><span /> <span /> <span /></div>
              <div className="st-paper">
                <div className="st-paper-heading" />
                <div className="st-paper-line wide" />
                <div className="st-paper-line" />
                <div className="st-paper-line medium" />
                <div className="st-paper-gap" />
                <div className="st-paper-code">
                  {Array.from({ length: 30 }).map((_, i) => (
                    <i key={i} style={{ height: `${22 + ((i * 13) % 28)}px` }} />
                  ))}
                </div>
                <div className="st-paper-line wide" />
                <div className="st-paper-line medium" />
              </div>
              <div className="st-scan-line" />
              <div className="st-scan-label"><span /> INFORMATION CAPTURED</div>
            </div>
            <p className="st-visual-caption">From information to insight.</p>
          </div>
        </div>
      </header>

      <section className="st-section st-intro" id="story">
        <div className="st-wrap">
          <div className="st-section-heading">
            <p className="st-kicker">{intro.eyebrow}</p>
            <h2>{intro.title}</h2>
          </div>
          <div className="st-intro-grid">
            <div className="st-intro-aside">
              <span className="st-quote-mark">“</span>
              <p>Good technology doesn't add complexity. It takes it away.</p>
              <span className="st-quote-by">— Rizwanul Haque</span>
            </div>
            <div className="st-prose">
              {intro.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="st-profile-section">
        <div className="st-wrap st-profile-grid">
          <div className="st-profile-card">
            <div className="st-profile-monogram">RH</div>
            <div>
              <p className="st-kicker">THE PERSON BEHIND THE PROJECT</p>
              <h2>{profile.name}</h2>
              <p className="st-profile-role">{profile.role}</p>
            </div>
          </div>
          <div className="st-profile-details">
            <p>{profile.summary}</p>
            <h3>Areas I work with</h3>
            <div className="st-tags">
              {expertise.map((item) => <span key={item}>{item}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="st-section" id="approach">
        <div className="st-wrap">
          <div className="st-section-heading st-heading-row">
            <div>
              <p className="st-kicker">HOW I WORK</p>
              <h2>A thoughtful approach to building.</h2>
            </div>
            <p className="st-heading-note">A few principles guide the way I think about products, code, and the people who use them.</p>
          </div>
          <div className="st-principles">
            {principles.map((item) => (
              <article className="st-principle" key={item.number}>
                <span className="st-principle-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="st-cta">
        <div className="st-wrap st-cta-inner">
          <div>
            <p className="st-kicker">LET'S CONNECT</p>
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <div className="st-contact-links">
            <a className="st-btn st-btn-dark" href={`mailto:${cta.email}`}>
              <span aria-hidden="true">✉</span> {cta.email}
            </a>
            <a className="st-btn st-btn-dark" href={`tel:${cta.phone}`}>
              <span aria-hidden="true">☎</span> {cta.phone}
            </a>
            <a className="st-btn st-btn-dark" href={cta.whatsapp} target="_blank" rel="noreferrer">
              <span aria-hidden="true">◉</span> WhatsApp
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap');

.st-about {
  --bg: #101b22;
  --panel: #15252d;
  --text: #f4f7f6;
  --muted: #aebdc0;
  --soft: #819397;
  --accent: #65dfc4;
  --line: rgba(218, 239, 235, .13);
  color: var(--text);
  background:
    linear-gradient(180deg, rgba(12, 25, 32, .94), rgba(16, 27, 34, .98)),
    var(--bg-image);
  background-size: cover;
  background-position: center;
  font-family: 'DM Sans', sans-serif;
  line-height: 1.7;
  min-height: 100vh;
  overflow: hidden;
}
.st-about *, .st-about *::before, .st-about *::after { box-sizing: border-box; }
.st-about h1, .st-about h2, .st-about h3, .st-about p { margin-top: 0; }
.st-about h1, .st-about h2, .st-about h3 { font-family: 'Manrope', sans-serif; line-height: 1.15; letter-spacing: -.035em; }
.st-wrap { width: min(1120px, calc(100% - 48px)); margin: 0 auto; }
.st-hero { padding: 88px 0 96px; }
.st-hero-grid { display: grid; grid-template-columns: 1.08fr .92fr; align-items: center; gap: 64px; }
.st-eyebrow, .st-kicker { color: var(--accent); font-size: .76rem; font-weight: 700; letter-spacing: .16em; text-transform: uppercase; }
.st-eyebrow { margin-bottom: 24px; }
.st-eyebrow span { color: #91a4a7; }
.st-hero h1 { max-width: 680px; margin-bottom: 24px; font-size: clamp(2.8rem, 5.4vw, 5rem); font-weight: 800; line-height: 1.04; }
.st-lead { max-width: 590px; color: var(--muted); font-size: 1.12rem; line-height: 1.85; }
.st-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 25px; margin-top: 34px; }
.st-btn { display: inline-flex; align-items: center; justify-content: center; gap: 12px; min-height: 48px; padding: 12px 21px; border-radius: 7px; font-weight: 700; text-decoration: none; transition: transform .2s, background .2s; }
.st-btn:hover { transform: translateY(-2px); }
.st-btn-primary { background: var(--accent); color: #10252a; }
.st-btn-primary:hover { background: #8af0da; }
.st-text-link { color: var(--text); text-decoration: none; font-weight: 600; }
.st-text-link span { color: var(--accent); margin-left: 5px; }
.st-visual { position: relative; max-width: 440px; width: 100%; justify-self: end; padding: 28px 18px 12px; }
.st-visual-glow { position: absolute; inset: 12% 4%; border-radius: 50%; background: rgba(65, 212, 184, .15); filter: blur(65px); }
.st-scan-frame { position: relative; padding: 13px; border: 1px solid rgba(140, 231, 212, .34); border-radius: 15px; background: rgba(21, 42, 49, .82); box-shadow: 0 28px 80px rgba(0,0,0,.3); transform: rotate(2deg); }
.st-scan-top { display: flex; gap: 6px; padding: 4px 7px 13px; }
.st-scan-top span { width: 7px; height: 7px; border-radius: 50%; background: #63817f; }
.st-paper { min-height: 330px; padding: 34px 32px; border-radius: 7px; background: #f1f6f3; }
.st-paper-heading { width: 43%; height: 12px; margin-bottom: 27px; border-radius: 8px; background: #18333a; }
.st-paper-line { width: 72%; height: 6px; margin: 13px 0; border-radius: 5px; background: #d3dfda; }
.st-paper-line.wide { width: 100%; }
.st-paper-line.medium { width: 55%; }
.st-paper-gap { height: 24px; }
.st-paper-code { display: flex; align-items: end; gap: 4px; height: 58px; margin: 8px 0 25px; }
.st-paper-code i { flex: 1; max-height: 50px; background: #17373a; }
.st-scan-line { position: absolute; top: 38%; left: 12px; right: 12px; height: 2px; background: var(--accent); box-shadow: 0 0 20px 5px rgba(101,223,196,.42); animation: st-sweep 3.8s ease-in-out infinite alternate; }
.st-scan-label { display: flex; align-items: center; gap: 8px; padding: 13px 9px 3px; color: #b6cfca; font: 600 .65rem 'DM Sans', sans-serif; letter-spacing: .13em; }
.st-scan-label span { width: 6px; height: 6px; border-radius: 50%; background: var(--accent); }
.st-visual-caption { position: relative; margin: 22px 0 0; color: var(--soft); text-align: center; font-size: .85rem; letter-spacing: .04em; }
@keyframes st-sweep { from { top: 25%; } to { top: 78%; } }

.st-section { padding: 100px 0; }
.st-intro { background: rgba(255,255,255,.025); border-top: 1px solid var(--line); border-bottom: 1px solid var(--line); }
.st-section-heading { max-width: 700px; margin-bottom: 52px; }
.st-kicker { margin-bottom: 14px; }
.st-section-heading h2 { margin-bottom: 0; font-size: clamp(2rem, 4vw, 3.25rem); font-weight: 750; }
.st-intro-grid { display: grid; grid-template-columns: .72fr 1.28fr; gap: 90px; align-items: start; }
.st-intro-aside { padding: 27px 28px; border-left: 2px solid var(--accent); background: rgba(101,223,196,.055); }
.st-quote-mark { display: block; height: 38px; color: var(--accent); font: 700 4rem/1 Georgia, serif; }
.st-intro-aside p { margin: 12px 0 22px; font: 700 1.45rem/1.45 'Manrope', sans-serif; }
.st-quote-by { color: var(--soft); font-size: .83rem; }
.st-prose p { margin: 0 0 20px; color: var(--muted); font-size: 1.04rem; line-height: 1.9; }
.st-prose p:last-child { margin-bottom: 0; }

.st-profile-section { padding: 76px 0; background: #14252d; border-bottom: 1px solid var(--line); }
.st-profile-grid { display: grid; grid-template-columns: .85fr 1.15fr; gap: 75px; align-items: center; }
.st-profile-card { display: flex; align-items: center; gap: 22px; }
.st-profile-monogram { display: grid; place-items: center; flex: 0 0 86px; width: 86px; height: 86px; border: 1px solid rgba(101,223,196,.5); border-radius: 50%; background: rgba(101,223,196,.1); color: var(--accent); font: 800 1.65rem 'Manrope', sans-serif; }
.st-profile-card .st-kicker { margin-bottom: 8px; font-size: .65rem; }
.st-profile-card h2 { margin: 0 0 5px; font-size: 1.65rem; }
.st-profile-role { margin: 0; color: var(--muted); font-size: .9rem; }
.st-profile-details > p { max-width: 620px; margin-bottom: 22px; color: var(--muted); }
.st-profile-details h3 { margin-bottom: 13px; font-size: .95rem; letter-spacing: 0; }
.st-tags { display: flex; flex-wrap: wrap; gap: 9px; }
.st-tags span { padding: 7px 12px; border: 1px solid var(--line); border-radius: 5px; color: #c5d3d1; font-size: .8rem; }

.st-heading-row { display: flex; justify-content: space-between; align-items: end; gap: 40px; max-width: none; }
.st-heading-row > div { max-width: 650px; }
.st-heading-note { max-width: 340px; margin-bottom: 4px; color: var(--muted); font-size: .95rem; }
.st-principles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 18px; }
.st-principle { min-height: 230px; padding: 28px; border: 1px solid var(--line); border-radius: 9px; background: rgba(255,255,255,.025); transition: transform .2s, border-color .2s, background .2s; }
.st-principle:hover { transform: translateY(-5px); border-color: rgba(101,223,196,.45); background: rgba(101,223,196,.045); }
.st-principle-number { display: inline-block; margin-bottom: 35px; color: var(--accent); font: 700 .8rem 'DM Sans', sans-serif; letter-spacing: .1em; }
.st-principle h3 { margin-bottom: 12px; font-size: 1.25rem; }
.st-principle p { margin: 0; color: var(--muted); font-size: .92rem; line-height: 1.8; }

.st-cta { padding: 65px 0; background: var(--accent); color: #10252a; }
.st-cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 35px; }
.st-cta .st-kicker { color: #24564f; }
.st-cta h2 { margin-bottom: 10px; font-size: clamp(1.8rem, 3.5vw, 2.7rem); }
.st-cta p:not(.st-kicker) { margin: 0; color: #28544e; }
.st-btn-dark { flex-shrink: 0; background: #10252a; color: #f4f7f6; }
.st-btn-dark:hover { background: #203b40; }
.st-contact-links { display: flex; flex-wrap: wrap; gap: 12px; }
.st-contact-links .st-btn { text-decoration: none; }

@media (max-width: 850px) {
  .st-hero { padding: 65px 0 75px; }
  .st-hero-grid { grid-template-columns: 1fr; gap: 35px; }
  .st-visual { justify-self: center; max-width: 390px; }
  .st-intro-grid, .st-profile-grid { grid-template-columns: 1fr; gap: 35px; }
  .st-intro-grid { gap: 28px; }
  .st-profile-grid { gap: 28px; }
  .st-heading-row { display: block; }
  .st-heading-note { margin-top: 18px; }
}
@media (max-width: 600px) {
  .st-wrap { width: min(100% - 36px, 1120px); }
  .st-hero { padding: 54px 0 62px; }
  .st-hero h1 { font-size: clamp(2.45rem, 12vw, 3.6rem); }
  .st-lead { font-size: 1rem; }
  .st-section { padding: 70px 0; }
  .st-section-heading { margin-bottom: 34px; }
  .st-paper { min-height: 285px; padding: 27px 23px; }
  .st-principles { grid-template-columns: 1fr; }
  .st-principle { min-height: auto; }
  .st-principle-number { margin-bottom: 22px; }
  .st-profile-card { align-items: flex-start; gap: 16px; }
  .st-profile-monogram { flex-basis: 66px; width: 66px; height: 66px; font-size: 1.3rem; }
  .st-profile-card h2 { font-size: 1.35rem; }
  .st-cta-inner { align-items: flex-start; flex-direction: column; }
  .st-contact-links { flex-direction: column; width: 100%; }
  .st-contact-links .st-btn { width: 100%; justify-content: center; }
}
@media (prefers-reduced-motion: reduce) {
  .st-scan-line { animation: none; top: 50%; }
  .st-about * { scroll-behavior: auto !important; transition: none !important; }
}
`;

