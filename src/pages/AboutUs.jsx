import React from "react";

const BG_IMAGE = "/src/static/images/bg2.jpg";

const CONTENT = {
  brand: "Scanning Tools",
  hero: {
    title: "We build scanning tools that read the world accurately.",
    text:
      "From a single barcode to a full document archive, we make scanning fast, reliable and simple for teams of every size.",
    primaryCta: { label: "Explore our tools", href: "/products" },
    secondaryCta: { label: "Contact us", href: "/contact" },
  },
  story: {
    title: "Our story",
    paragraphs: [
      "Scanning Tools started with a simple frustration: the equipment people rely on every day was either too complicated or too unreliable. We set out to fix that.",
      "Today we help warehouses, clinics, offices and workshops capture information correctly the first time, so their teams can spend time on work that matters.",
    ],
  },
  stats: [
    { value: "10,000+", label: "Customers served" },
    { value: "40+", label: "Countries" },
    { value: "99.9%", label: "Scan accuracy" },
    { value: "24/7", label: "Support" },
  ],
  values: [
    {
      title: "Accuracy first",
      text: "Every tool is tested against real-world conditions: poor light, worn labels and busy shifts.",
    },
    {
      title: "Simple to use",
      text: "If it needs a manual to get started, we keep working on it until it doesn’t.",
    },
    {
      title: "Built to last",
      text: "We choose durable materials and offer repairs and upgrades before replacements.",
    },
    {
      title: "Honest support",
      text: "You talk to people who know the product and who stay with you until it’s solved.",
    },
  ],
  team: [
    { name: "Aarav Sharma", role: "Founder & CEO" },
    { name: "Meera Kapoor", role: "Head of Engineering" },
    { name: "Rohan Verma", role: "Head of Product" },
    { name: "Neha Singh", role: "Customer Success Lead" },
  ],
  cta: {
    title: "Ready to scan smarter?",
    text: "Tell us what you need to capture and we’ll recommend the right tool.",
    button: { label: "Talk to our team", href: "/contact" },
  },
};

function initials(name) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export default function AboutUs() {
  const { hero, story, stats, values, team, cta } = CONTENT;

  return (
    <div className="st-about" style={{ "--bg-image": `url(${BG_IMAGE})` }}>
      <style>{css}</style>

      {/* Hero */}
      <header className="st-hero">
        <div className="st-wrap st-hero-grid">
          <div className="st-hero-copy">
            <p className="st-brand">{CONTENT.brand}</p>
            <h1>{hero.title}</h1>
            <p className="st-lead">{hero.text}</p>
            <div className="st-actions">
              <a className="st-btn st-btn-primary" href={hero.primaryCta.href}>
                {hero.primaryCta.label}
              </a>
              <a className="st-btn st-btn-ghost" href={hero.secondaryCta.href}>
                {hero.secondaryCta.label}
              </a>
            </div>
          </div>

          {/* A document being scanned: the one animated moment on the page */}
          <div className="st-scan" aria-hidden="true">
            <span className="st-corner tl" />
            <span className="st-corner tr" />
            <span className="st-corner bl" />
            <span className="st-corner br" />
            <div className="st-doc">
              <i style={{ width: "42%" }} className="strong" />
              <i style={{ width: "88%" }} />
              <i style={{ width: "76%" }} />
              <i style={{ width: "92%" }} />
              <i style={{ width: "58%" }} />
              <div className="st-code">
                {Array.from({ length: 28 }).map((_, i) => (
                  <b key={i} style={{ width: `${2 + ((i * 7) % 5)}px` }} />
                ))}
              </div>
              <i style={{ width: "80%" }} />
              <i style={{ width: "64%" }} />
            </div>
            <div className="st-beam" />
          </div>
        </div>
      </header>

      {/* Story */}
      <section className="st-section">
        <div className="st-wrap st-story">
          <h2>{story.title}</h2>
          <div>
            {story.paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="st-stats-band">
        <div className="st-wrap">
          <dl className="st-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.label}</dt>
                <dd>{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Values */}
      <section className="st-section">
        <div className="st-wrap">
          <h2>What we stand for</h2>
          <ul className="st-values">
            {values.map((v) => (
              <li key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Team */}
      <section className="st-section st-team-section">
        <div className="st-wrap">
          <h2>The people behind the tools</h2>
          <ul className="st-team">
            {team.map((m) => (
              <li key={m.name}>
                <span className="st-avatar">{initials(m.name)}</span>
                <strong>{m.name}</strong>
                <span>{m.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="st-cta">
        <div className="st-wrap st-cta-inner">
          <div>
            <h2>{cta.title}</h2>
            <p>{cta.text}</p>
          </div>
          <a className="st-btn st-btn-light" href={cta.button.href}>
            {cta.button.label}
          </a>
        </div>
      </section>
    </div>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,700&family=JetBrains+Mono:wght@400;500;700&display=swap');

.st-about {
  --bg: #444247;
  --text: #f3f2f5;
  --muted: #cfcdd5;
  --ink: #0f2230;              /* dark ink, used inside the white scan card */
  --doc-line: #d5dfe2;
  --beam: #12b5a6;
  --beam-soft: #d6f1ed;
  --deep: #0b3b4a;
  --line: rgba(255, 255, 255, 0.2);
  --font-mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  margin: 0;
  min-height: 100vh;
  background-color: var(--bg);
  background-image:
    linear-gradient(rgba(80, 77, 85, 0.82), rgba(68, 66, 71, 0.92)),
    var(--bg-image);
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  background-attachment: fixed;
  color: var(--text);
  font-family: var(--font-mono);
  -webkit-font-smoothing: antialiased;
  line-height: 1.65;
}
.st-about *, .st-about *::before, .st-about *::after { box-sizing: border-box; }
.st-about h1, .st-about h2, .st-about h3 {
  font-family: 'Bricolage Grotesque', var(--font-mono);
  line-height: 1.12;
  margin: 0;
  letter-spacing: -0.01em;
}
.st-about p { margin: 0; }
.st-wrap { width: min(1120px, 100% - 3rem); margin-inline: auto; }

/* Buttons */
.st-btn {
  display: inline-block; padding: .8rem 1.4rem; border-radius: 8px;
  font-weight: 600; text-decoration: none; transition: background .2s, color .2s, border-color .2s;
}
.st-btn:focus-visible { outline: 3px solid var(--beam); outline-offset: 3px; }
.st-btn-primary { background: var(--beam); color: #04201f; }
.st-btn-primary:hover { background: #37cfc0; }
.st-btn-ghost { border: 1.5px solid var(--text); color: var(--text); }
.st-btn-ghost:hover { background: var(--text); color: #2b2a2f; }
.st-btn-light { background: #fff; color: var(--deep); }
.st-btn-light:hover { background: var(--beam-soft); }

/* Hero */
.st-hero { padding: 5rem 0 4.5rem; }
.st-hero-grid { display: grid; grid-template-columns: 1.15fr .85fr; gap: 4rem; align-items: center; }
.st-brand { font-weight: 600; color: var(--beam); margin-bottom: 1rem; }
.st-hero h1 { font-size: clamp(2.2rem, 5vw, 3.7rem); font-weight: 700; }
.st-lead { margin-top: 1.4rem; font-size: 1.15rem; color: var(--muted); max-width: 52ch; }
.st-actions { margin-top: 2rem; display: flex; flex-wrap: wrap; gap: .8rem; }

/* Scan graphic */
.st-scan { position: relative; aspect-ratio: 4 / 5; max-width: 380px; width: 100%; justify-self: center; padding: 14px; }
.st-corner { position: absolute; width: 34px; height: 34px; border: 3px solid var(--beam); }
.st-corner.tl { top: 0; left: 0; border-right: 0; border-bottom: 0; border-top-left-radius: 8px; }
.st-corner.tr { top: 0; right: 0; border-left: 0; border-bottom: 0; border-top-right-radius: 8px; }
.st-corner.bl { bottom: 0; left: 0; border-right: 0; border-top: 0; border-bottom-left-radius: 8px; }
.st-corner.br { bottom: 0; right: 0; border-left: 0; border-top: 0; border-bottom-right-radius: 8px; }
.st-doc {
  height: 100%; background: #fff; border-radius: 6px; padding: 2rem 1.6rem;
  display: flex; flex-direction: column; gap: .9rem; box-shadow: 0 12px 40px rgba(0,0,0,.35);
}
.st-doc i { display: block; height: 9px; border-radius: 5px; background: var(--doc-line); }
.st-doc i.strong { height: 14px; background: var(--ink); }
.st-code { display: flex; align-items: stretch; gap: 3px; height: 54px; margin: .6rem 0; }
.st-code b { display: block; background: var(--ink); }
.st-beam {
  position: absolute; left: 6px; right: 6px; top: 14px; height: 3px; background: var(--beam);
  box-shadow: 0 0 18px 6px rgba(18,181,166,.45);
  animation: st-sweep 3.6s ease-in-out infinite alternate;
}
@keyframes st-sweep { from { top: 14px; } to { top: calc(100% - 17px); } }

/* Sections */
.st-section { padding: 4.5rem 0; }
.st-section h2 { font-size: clamp(1.7rem, 3.2vw, 2.4rem); font-weight: 700; }

.st-story { display: grid; grid-template-columns: 1fr 1.4fr; gap: 3rem; align-items: start; }
.st-story p { font-size: 1.1rem; color: var(--muted); max-width: 62ch; }
.st-story p + p { margin-top: 1.1rem; }

/* Stats */
.st-stats-band { background: rgba(11, 59, 74, 0.78); backdrop-filter: blur(4px); color: #fff; padding: 3rem 0; }
.st-stats { display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; margin: 0; }
.st-stats div { display: flex; flex-direction: column-reverse; gap: .3rem; }
.st-stats dd { margin: 0; font-family: 'Bricolage Grotesque', sans-serif; font-size: clamp(2rem, 4vw, 2.9rem); font-weight: 700; }
.st-stats dt { color: #a9d4d9; }

/* Values */
.st-values { list-style: none; padding: 0; margin: 2.5rem 0 0; display: grid; grid-template-columns: repeat(2, 1fr); gap: 0 3.5rem; }
.st-values li { padding: 1.6rem 0; border-top: 1px solid var(--line); }
.st-values h3 { font-size: 1.3rem; font-weight: 500; margin-bottom: .5rem; }
.st-values p { color: var(--muted); max-width: 48ch; }

/* Team */
.st-team-section { background: rgba(255, 255, 255, 0.06); backdrop-filter: blur(4px); border-block: 1px solid var(--line); }
.st-team { list-style: none; padding: 0; margin: 2.5rem 0 0; display: grid; grid-template-columns: repeat(4, 1fr); gap: 2rem; }
.st-team li { display: flex; flex-direction: column; gap: .2rem; }
.st-team li span:last-child { color: var(--muted); font-size: .95rem; }
.st-avatar {
  width: 72px; height: 72px; border-radius: 50%; margin-bottom: .8rem;
  display: grid; place-items: center; background: var(--beam-soft); color: var(--deep);
  font-family: 'Bricolage Grotesque', sans-serif; font-weight: 700; font-size: 1.3rem;
}

/* CTA */
.st-cta { background: var(--beam); padding: 4rem 0; }
.st-cta-inner { display: flex; align-items: center; justify-content: space-between; gap: 2rem; flex-wrap: wrap; }
.st-cta h2 { font-size: clamp(1.7rem, 3.2vw, 2.4rem); color: #04201f; }
.st-cta p { margin-top: .5rem; color: #08332f; font-size: 1.1rem; }

/* Responsive */
@media (max-width: 900px) {
  .st-hero-grid, .st-story { grid-template-columns: 1fr; gap: 2.5rem; }
  .st-stats, .st-team { grid-template-columns: repeat(2, 1fr); }
  .st-hero { padding-top: 3rem; }
}
@media (max-width: 600px) {
  .st-values { grid-template-columns: 1fr; }
  .st-section { padding: 3rem 0; }
}
@media (prefers-reduced-motion: reduce) {
  .st-beam { animation: none; top: 50%; }
}
`;