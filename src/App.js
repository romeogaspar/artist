import { useState, useEffect } from "react";

const FONTS = `@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;1,400;1,700&family=Libre+Baskerville:ital,wght@0,400;0,700;1,400&family=DM+Mono:wght@300;400&display=swap');`;

const css = `
${FONTS}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
:root {
  --ink: #1A1612;
  --ink-soft: #2E2822;
  --sepia: #6B5C4E;
  --dust: #9A8C80;
  --sand: #C8B8A8;
  --paper: #F2EDE5;
  --cream: #FAF7F2;
  --white: #FFFEFB;
  --terracotta: #B05A3A;
  --terracotta-light: #CC7A5A;
  --sage: #6B7C65;
  --font-display: 'Playfair Display', Georgia, serif;
  --font-body: 'Libre Baskerville', Georgia, serif;
  --font-mono: 'DM Mono', monospace;
}
html { scroll-behavior: smooth; }
body { background: var(--cream); color: var(--ink); font-family: var(--font-body); overflow-x: hidden; cursor: none; }
::selection { background: var(--terracotta); color: var(--white); }

/* CUSTOM CURSOR */
.cursor { width: 8px; height: 8px; background: var(--ink); border-radius: 50%; position: fixed; pointer-events: none; z-index: 9999; transform: translate(-50%,-50%); transition: transform 0.1s, background 0.2s, width 0.2s, height 0.2s; }
.cursor.hovering { width: 36px; height: 36px; background: var(--terracotta); mix-blend-mode: multiply; }

/* NAV */
.nav { position: fixed; top: 0; left: 0; right: 0; z-index: 100; padding: 0 3rem; height: 60px; display: flex; align-items: center; justify-content: space-between; background: rgba(250,247,242,0.92); backdrop-filter: blur(10px); border-bottom: 1px solid rgba(26,22,18,0.08); }
.nav-logo { font-family: var(--font-display); font-size: 1.15rem; font-weight: 400; font-style: italic; color: var(--ink); cursor: pointer; letter-spacing: 0.02em; }
.nav-issue { font-family: var(--font-mono); font-size: 0.65rem; color: var(--dust); letter-spacing: 0.12em; text-transform: uppercase; }
.nav-links { display: flex; gap: 2rem; align-items: center; }
.nav-link { font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sepia); cursor: pointer; background: none; border: none; transition: color 0.2s; padding: 0; }
.nav-link:hover, .nav-link.active { color: var(--terracotta); }
.nav-mobile-btn { display: none; background: none; border: none; cursor: pointer; font-size: 1.2rem; color: var(--ink); }

/* HERO — editorial magazine cover */
.hero { min-height: 100vh; display: grid; grid-template-columns: 1fr 1fr; position: relative; overflow: hidden; padding-top: 60px; }
.hero-left { display: flex; flex-direction: column; justify-content: space-between; padding: 4rem 3rem 3rem 4rem; border-right: 1px solid rgba(26,22,18,0.1); }
.hero-masthead { }
.hero-vol { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--dust); margin-bottom: 2rem; display: flex; align-items: center; gap: 1rem; }
.hero-vol::after { content: ''; flex: 1; height: 1px; background: var(--sand); }
.hero-name { font-family: var(--font-display); font-size: clamp(3.5rem, 6vw, 6.5rem); font-weight: 700; line-height: 0.9; color: var(--ink); letter-spacing: -0.02em; }
.hero-name em { font-style: italic; font-weight: 400; color: var(--terracotta); }
.hero-descriptor { margin-top: 2rem; }
.hero-descriptor p { font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.1em; text-transform: uppercase; color: var(--sepia); line-height: 2.2; }
.hero-bottom { }
.hero-tagline { font-family: var(--font-display); font-size: 1.2rem; font-style: italic; color: var(--sepia); line-height: 1.6; max-width: 360px; margin-bottom: 2rem; border-left: 2px solid var(--terracotta); padding-left: 1.2rem; }
.hero-nav-chips { display: flex; gap: 0.5rem; flex-wrap: wrap; }
.hero-chip { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; padding: 6px 14px; border: 1px solid var(--sand); color: var(--sepia); cursor: pointer; background: none; transition: all 0.2s; }
.hero-chip:hover { background: var(--ink); color: var(--cream); border-color: var(--ink); }
.hero-right { position: relative; overflow: hidden; }
.hero-img-main { width: 100%; height: 100%; object-fit: cover; filter: sepia(15%); }
.hero-img-caption { position: absolute; bottom: 2rem; right: 2rem; font-family: var(--font-mono); font-size: 0.58rem; color: rgba(255,255,255,0.7); letter-spacing: 0.1em; text-transform: uppercase; text-align: right; background: rgba(26,22,18,0.4); padding: 6px 10px; }
.hero-index { position: absolute; left: -1px; top: 50%; transform: translateY(-50%); writing-mode: vertical-rl; font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.2em; text-transform: uppercase; color: var(--dust); padding: 1rem 0.6rem; border-left: 1px solid var(--sand); }

/* SECTION COMMON */
.section { padding: 6rem 0; }
.section-inner { max-width: 1160px; margin: 0 auto; padding: 0 4rem; }
.section-rule { display: flex; align-items: center; gap: 1.5rem; margin-bottom: 3rem; }
.section-rule-label { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.22em; text-transform: uppercase; color: var(--terracotta); white-space: nowrap; }
.section-rule-line { flex: 1; height: 1px; background: var(--sand); }
.section-rule-num { font-family: var(--font-mono); font-size: 0.62rem; color: var(--sand); }
.section-heading { font-family: var(--font-display); font-size: clamp(2.5rem, 4vw, 4rem); font-weight: 400; line-height: 1.05; color: var(--ink); }
.section-heading em { font-style: italic; color: var(--terracotta); }

/* ABOUT */
.about-section { background: var(--white); border-top: 1px solid rgba(26,22,18,0.08); border-bottom: 1px solid rgba(26,22,18,0.08); }
.about-layout { display: grid; grid-template-columns: 1fr 1.6fr; gap: 5rem; align-items: start; }
.about-img-col { position: sticky; top: 100px; }
.about-img-frame { position: relative; }
.about-img-frame img { width: 100%; aspect-ratio: 3/4; object-fit: cover; filter: sepia(10%); }
.about-img-label { position: absolute; bottom: -1px; left: 0; right: 0; background: var(--ink); color: var(--cream); font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.12em; text-transform: uppercase; padding: 8px 12px; }
.about-pull-quote { font-family: var(--font-display); font-size: 1.5rem; font-style: italic; color: var(--ink); line-height: 1.5; border-top: 2px solid var(--ink); border-bottom: 1px solid var(--sand); padding: 1.5rem 0; margin: 2.5rem 0; }
.about-body p { font-size: 0.95rem; line-height: 2; color: var(--ink-soft); margin-bottom: 1.5rem; font-weight: 400; }
.about-body p:first-child::first-letter { font-family: var(--font-display); font-size: 4rem; font-weight: 700; float: left; line-height: 0.8; margin: 0.1em 0.1em 0 0; color: var(--terracotta); }
.about-tags { display: flex; flex-wrap: wrap; gap: 0.5rem; margin-top: 2rem; }
.about-tag { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; padding: 5px 12px; background: var(--paper); color: var(--sepia); border: 1px solid var(--sand); }

/* DANCE */
.dance-section { background: var(--ink); color: var(--cream); }
.dance-section .section-rule-label { color: var(--terracotta-light); }
.dance-section .section-rule-line { background: rgba(255,255,255,0.1); }
.dance-section .section-rule-num { color: rgba(255,255,255,0.2); }
.dance-section .section-heading { color: var(--cream); }
.dance-layout { display: grid; grid-template-columns: 1.4fr 1fr; gap: 4rem; margin-top: 3rem; align-items: start; }
.dance-feature { position: relative; overflow: hidden; }
.dance-feature img { width: 100%; aspect-ratio: 2/3; object-fit: cover; filter: contrast(1.05) sepia(10%); transition: transform 0.6s ease; }
.dance-feature:hover img { transform: scale(1.03); }
.dance-feature-caption { position: absolute; bottom: 0; left: 0; right: 0; padding: 2rem; background: linear-gradient(to top, rgba(26,22,18,0.9) 0%, transparent 100%); }
.dance-feature-caption h3 { font-family: var(--font-display); font-size: 1.6rem; font-style: italic; color: var(--white); }
.dance-feature-caption p { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.55); margin-top: 0.3rem; }
.dance-sidebar { display: flex; flex-direction: column; gap: 1px; }
.dance-item { background: var(--ink-soft); padding: 1.5rem; border-left: 2px solid transparent; transition: border-color 0.2s, background 0.2s; cursor: pointer; }
.dance-item:hover { border-left-color: var(--terracotta); background: rgba(255,255,255,0.03); }
.dance-item-num { font-family: var(--font-mono); font-size: 0.6rem; color: rgba(255,255,255,0.2); margin-bottom: 0.5rem; }
.dance-item-title { font-family: var(--font-display); font-size: 1.05rem; font-style: italic; color: var(--cream); margin-bottom: 0.3rem; }
.dance-item-meta { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.1em; text-transform: uppercase; color: rgba(255,255,255,0.35); }

/* ACTING */
.acting-section { background: var(--paper); }
.acting-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--sand); margin-top: 3rem; }
.acting-card { background: var(--cream); padding: 2rem; display: flex; flex-direction: column; transition: background 0.2s; cursor: pointer; }
.acting-card:hover { background: var(--white); }
.acting-card-type { font-family: var(--font-mono); font-size: 0.58rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--terracotta); margin-bottom: 0.75rem; }
.acting-card-title { font-family: var(--font-display); font-size: 1.2rem; font-style: italic; color: var(--ink); line-height: 1.3; margin-bottom: 0.5rem; }
.acting-card-role { font-size: 0.82rem; color: var(--sepia); margin-bottom: 0.75rem; }
.acting-card-year { font-family: var(--font-mono); font-size: 0.65rem; color: var(--sand); margin-top: auto; }
.acting-card.feature { grid-column: span 2; flex-direction: row; gap: 2rem; align-items: center; }
.acting-card.feature img { width: 220px; height: 160px; object-fit: cover; flex-shrink: 0; filter: sepia(15%); }
.acting-card.feature .acting-card-title { font-size: 1.6rem; }

/* RESEARCH */
.research-section { background: var(--white); }
.research-layout { display: grid; grid-template-columns: 280px 1fr; gap: 5rem; margin-top: 3rem; }
.research-toc { position: sticky; top: 100px; }
.research-toc-label { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dust); margin-bottom: 1rem; }
.research-toc-item { font-size: 0.85rem; color: var(--sepia); padding: 8px 0; border-bottom: 1px solid var(--paper); cursor: pointer; transition: color 0.2s; display: flex; align-items: center; gap: 0.75rem; }
.research-toc-item:hover { color: var(--terracotta); }
.research-toc-item::before { content: '—'; font-family: var(--font-mono); font-size: 0.7rem; color: var(--sand); }
.research-entries { display: flex; flex-direction: column; gap: 3rem; }
.research-entry { border-top: 1px solid var(--sand); padding-top: 2rem; }
.research-entry-meta { display: flex; gap: 1.5rem; align-items: center; margin-bottom: 1rem; flex-wrap: wrap; }
.research-entry-type { font-family: var(--font-mono); font-size: 0.58rem; letter-spacing: 0.18em; text-transform: uppercase; background: var(--ink); color: var(--cream); padding: 4px 10px; }
.research-entry-year { font-family: var(--font-mono); font-size: 0.62rem; color: var(--dust); }
.research-entry-title { font-family: var(--font-display); font-size: 1.4rem; font-style: italic; color: var(--ink); margin-bottom: 0.75rem; line-height: 1.3; }
.research-entry-abstract { font-size: 0.88rem; color: var(--sepia); line-height: 1.9; margin-bottom: 1rem; }
.research-entry-link { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: var(--terracotta); cursor: pointer; border: none; background: none; font-family: var(--font-mono); transition: opacity 0.2s; }
.research-entry-link:hover { opacity: 0.65; }

/* NOTES */
.notes-section { background: var(--paper); }
.notes-masthead { text-align: center; padding-bottom: 3rem; border-bottom: 1px solid var(--sand); margin-bottom: 3rem; }
.notes-masthead-title { font-family: var(--font-display); font-size: clamp(3rem, 6vw, 6rem); font-weight: 700; letter-spacing: -0.03em; color: var(--ink); line-height: 1; }
.notes-masthead-sub { font-family: var(--font-mono); font-size: 0.65rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--dust); margin-top: 1rem; }
.notes-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 0; }
.notes-grid-col { display: flex; flex-direction: column; gap: 0; }
.notes-grid-col:first-child { border-right: 1px solid var(--sand); }
.note-card { padding: 2.5rem; border-bottom: 1px solid var(--sand); cursor: pointer; transition: background 0.2s; }
.note-card:hover { background: var(--white); }
.note-card.featured { background: var(--ink); color: var(--cream); }
.note-card.featured:hover { background: var(--ink-soft); }
.note-cat { font-family: var(--font-mono); font-size: 0.58rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--terracotta); margin-bottom: 0.75rem; }
.note-card.featured .note-cat { color: var(--terracotta-light); }
.note-title { font-family: var(--font-display); font-size: 1.25rem; font-style: italic; color: var(--ink); line-height: 1.35; margin-bottom: 0.75rem; }
.note-card.featured .note-title { color: var(--cream); font-size: 1.5rem; }
.note-excerpt { font-size: 0.83rem; color: var(--sepia); line-height: 1.8; margin-bottom: 1rem; }
.note-card.featured .note-excerpt { color: rgba(250,247,242,0.65); }
.note-meta { font-family: var(--font-mono); font-size: 0.6rem; color: var(--dust); letter-spacing: 0.08em; }
.note-card.featured .note-meta { color: rgba(255,255,255,0.3); }
.note-read-more { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--terracotta); margin-top: 0.75rem; display: block; }

/* CONTACT */
.contact-section { background: var(--cream); }
.contact-layout { display: grid; grid-template-columns: 1fr 1fr; gap: 6rem; }
.contact-editorial { }
.contact-big-quote { font-family: var(--font-display); font-size: clamp(2rem, 4vw, 3.5rem); font-style: italic; font-weight: 400; line-height: 1.2; color: var(--ink); margin-bottom: 3rem; }
.contact-big-quote em { color: var(--terracotta); }
.contact-channels { display: flex; flex-direction: column; gap: 1px; }
.contact-channel { display: flex; justify-content: space-between; align-items: center; padding: 1.2rem 0; border-bottom: 1px solid var(--sand); }
.contact-channel-label { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--dust); }
.contact-channel-value { font-size: 0.9rem; color: var(--sepia); }
.contact-form-side { }
.contact-form-label { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.18em; text-transform: uppercase; color: var(--terracotta); margin-bottom: 2rem; }
.form-field { margin-bottom: 1.5rem; }
.field-label { font-family: var(--font-mono); font-size: 0.6rem; letter-spacing: 0.14em; text-transform: uppercase; color: var(--sepia); display: block; margin-bottom: 0.5rem; }
.field-input, .field-textarea, .field-select { width: 100%; background: transparent; border: none; border-bottom: 1px solid var(--sand); padding: 10px 0; font-size: 0.9rem; font-family: var(--font-body); color: var(--ink); outline: none; transition: border-color 0.2s; appearance: none; }
.field-input:focus, .field-textarea:focus, .field-select:focus { border-bottom-color: var(--ink); }
.field-textarea { height: 100px; resize: none; }
.field-select { background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='10' height='6' viewBox='0 0 10 6'%3E%3Cpath d='M1 1l4 4 4-4' stroke='%239A8C80' stroke-width='1.2' fill='none'/%3E%3C/svg%3E"); background-repeat: no-repeat; background-position: right 0 center; padding-right: 24px; }
.field-select option { background: var(--cream); color: var(--ink); }
.submit-btn { background: var(--ink); color: var(--cream); padding: 14px 36px; font-family: var(--font-mono); font-size: 0.68rem; letter-spacing: 0.18em; text-transform: uppercase; border: none; cursor: pointer; margin-top: 1rem; transition: background 0.2s; }
.submit-btn:hover { background: var(--terracotta); }
.contact-success { text-align: center; padding: 3rem 0; }
.contact-success h3 { font-family: var(--font-display); font-size: 2rem; font-style: italic; color: var(--terracotta); margin-bottom: 1rem; }
.contact-success p { font-size: 0.88rem; color: var(--sepia); line-height: 1.8; }

/* PLATFORM REC */
.platform-section { background: var(--ink); padding: 5rem 0; }
.platform-grid { display: grid; grid-template-columns: repeat(3,1fr); gap: 1px; background: rgba(255,255,255,0.06); margin-top: 3rem; }
.platform-card { background: var(--ink); padding: 2.5rem; }
.platform-card.recommended { background: var(--ink-soft); border-top: 2px solid var(--terracotta); }
.platform-rec-badge { font-family: var(--font-mono); font-size: 0.58rem; letter-spacing: 0.16em; text-transform: uppercase; color: var(--terracotta-light); margin-bottom: 0.75rem; }
.platform-name { font-family: var(--font-display); font-size: 1.6rem; font-style: italic; color: var(--cream); margin-bottom: 0.5rem; }
.platform-desc { font-size: 0.82rem; color: rgba(250,247,242,0.5); line-height: 1.8; margin-bottom: 1.5rem; font-weight: 300; }
.platform-pros { list-style: none; }
.platform-pro { font-size: 0.8rem; color: rgba(250,247,242,0.65); padding: 5px 0; border-bottom: 1px solid rgba(255,255,255,0.05); display: flex; gap: 8px; }
.platform-pro::before { content: '+'; color: var(--sage); font-family: var(--font-mono); flex-shrink: 0; }
.platform-con { font-size: 0.8rem; color: rgba(250,247,242,0.35); padding: 5px 0; display: flex; gap: 8px; }
.platform-con::before { content: '−'; color: rgba(176,90,58,0.6); font-family: var(--font-mono); flex-shrink: 0; }
.platform-verdict { margin-top: 1.5rem; font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.1em; color: var(--terracotta-light); }

/* FOOTER */
.footer { background: var(--ink-soft); padding: 4rem 0 2rem; border-top: 1px solid rgba(255,255,255,0.06); }
.footer-inner { max-width: 1160px; margin: 0 auto; padding: 0 4rem; }
.footer-top { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 3rem; flex-wrap: wrap; gap: 2rem; }
.footer-logo { font-family: var(--font-display); font-size: 1.4rem; font-style: italic; color: var(--cream); }
.footer-tagline { font-family: var(--font-mono); font-size: 0.62rem; color: rgba(255,255,255,0.3); letter-spacing: 0.1em; margin-top: 0.4rem; }
.footer-links { display: flex; gap: 2rem; flex-wrap: wrap; }
.footer-link { font-family: var(--font-mono); font-size: 0.62rem; letter-spacing: 0.12em; text-transform: uppercase; color: rgba(255,255,255,0.35); cursor: pointer; background: none; border: none; transition: color 0.2s; font-family: var(--font-mono); }
.footer-link:hover { color: var(--terracotta-light); }
.footer-bottom { border-top: 1px solid rgba(255,255,255,0.06); padding-top: 2rem; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 1rem; }
.footer-copy { font-family: var(--font-mono); font-size: 0.6rem; color: rgba(255,255,255,0.2); letter-spacing: 0.08em; }

/* TOAST */
.toast { position: fixed; bottom: 2rem; left: 50%; transform: translateX(-50%) translateY(80px); background: var(--ink); color: var(--cream); padding: 0.75rem 1.5rem; font-family: var(--font-mono); font-size: 0.7rem; letter-spacing: 0.1em; z-index: 999; opacity: 0; transition: all 0.3s; pointer-events: none; white-space: nowrap; }
.toast.show { transform: translateX(-50%) translateY(0); opacity: 1; }

/* ANIMATIONS */
@keyframes fadeUp { from { opacity:0; transform: translateY(20px); } to { opacity:1; transform: translateY(0); } }
.hero-left > * { animation: fadeUp 0.7s ease both; }
.hero-left > *:nth-child(1) { animation-delay: 0.1s; }
.hero-left > *:nth-child(2) { animation-delay: 0.25s; }
.hero-left > *:nth-child(3) { animation-delay: 0.4s; }

/* RESPONSIVE */
@media (max-width: 960px) {
  .nav-links { display: none; }
  .nav-mobile-btn { display: block; }
  .nav { padding: 0 1.5rem; }
  .hero { grid-template-columns: 1fr; min-height: auto; }
  .hero-left { padding: 3rem 2rem 2rem; border-right: none; border-bottom: 1px solid rgba(26,22,18,0.1); }
  .hero-right { height: 400px; }
  .about-layout, .dance-layout, .research-layout, .contact-layout { grid-template-columns: 1fr; gap: 3rem; }
  .about-img-col { position: static; }
  .acting-grid { grid-template-columns: 1fr; }
  .acting-card.feature { flex-direction: column; grid-column: auto; }
  .acting-card.feature img { width: 100%; height: 200px; }
  .notes-grid { grid-template-columns: 1fr; }
  .notes-grid-col:first-child { border-right: none; border-bottom: 1px solid var(--sand); }
  .platform-grid { grid-template-columns: 1fr; }
  .section-inner { padding: 0 2rem; }
  .footer-inner { padding: 0 2rem; }
}
@media (max-width: 560px) {
  .hero-name { font-size: 3rem; }
  .research-layout { grid-template-columns: 1fr; }
  .research-toc { position: static; }
}
`;

const PAGES = ["home","about","dance","acting","research","notes","contact"];

export default function App() {
  const [page, setPage] = useState("home");
  const [cursor, setCursor] = useState({ x: -100, y: -100, hovering: false });
  const [contactDone, setContactDone] = useState(false);
  const [toast, setToast] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [form, setForm] = useState({ name:"", email:"", subject:"", message:"" });

  useEffect(() => {
    const move = e => setCursor(c => ({ ...c, x: e.clientX, y: e.clientY }));
    const over = e => { if (e.target.closest("button,a,.hero-chip,.dance-item,.note-card,.acting-card,.portfolio-item")) setCursor(c => ({...c, hovering:true})); else setCursor(c => ({...c, hovering:false})); };
    window.addEventListener("mousemove", move);
    window.addEventListener("mouseover", over);
    return () => { window.removeEventListener("mousemove", move); window.removeEventListener("mouseover", over); };
  }, []);

  const showToast = (msg) => { setToast(msg); setToastVisible(true); setTimeout(() => setToastVisible(false), 3000); };
  const nav = (p) => { setPage(p); window.scrollTo(0,0); };

  return (
    <>
      <style>{css}</style>
      <div className={`cursor${cursor.hovering?" hovering":""}`} style={{ left: cursor.x, top: cursor.y }} />

      {/* NAV */}
      <nav className="nav">
        <div>
          <div className="nav-logo" onClick={() => nav("home")}>Alessandra Reyes</div>
          <div className="nav-issue">Artist · Researcher · Writer</div>
        </div>
        <div className="nav-links">
          {PAGES.map(p => (
            <button key={p} className={`nav-link${page===p?" active":""}`} onClick={() => nav(p)}>
              {p === "research" ? "Research" : p.charAt(0).toUpperCase()+p.slice(1)}
            </button>
          ))}
        </div>
        <button className="nav-mobile-btn" onClick={() => { const i = PAGES.indexOf(page); nav(PAGES[(i+1)%PAGES.length]); }}>☰</button>
      </nav>

      {/* ── HOME ── */}
      {page === "home" && (
        <section className="hero">
          <div className="hero-left">
            <div className="hero-masthead">
              <div className="hero-vol">Vol. IV · 2025 · Manila & Beyond</div>
              <h1 className="hero-name">ALES-<br />SAN-<br /><em>DRA</em></h1>
              <div className="hero-descriptor">
                <p>Dancer · Choreographer<br />Actor · Researcher<br />Writer · Consultant</p>
              </div>
            </div>
            <div className="hero-bottom">
              <p className="hero-tagline">"The body remembers what the mind forgets — and my work begins at that threshold."</p>
              <div className="hero-nav-chips">
                {["Dance","Acting","Research","Notes","Contact"].map(l => (
                  <button key={l} className="hero-chip" onClick={() => nav(l.toLowerCase())}>{l}</button>
                ))}
              </div>
            </div>
          </div>
          <div className="hero-right">
            <img className="hero-img-main" src="https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=900&q=80" alt="Alessandra Reyes" />
            <div className="hero-img-caption">Photo: Manila, 2024 · Contemporary Dance Series</div>
            <div className="hero-index">Archive · 2015–2025</div>
          </div>
        </section>
      )}

      {/* ── ABOUT ── */}
      {page === "about" && (
        <section className="section about-section" style={{ paddingTop:"5rem" }}>
          <div className="section-inner">
            <div className="section-rule"><span className="section-rule-label">Story</span><div className="section-rule-line"/><span className="section-rule-num">01</span></div>
            <div className="about-layout">
              <div className="about-img-col">
                <div className="about-img-frame">
                  <img src="https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80" alt="Portrait" />
                  <div className="about-img-label">Manila, Philippines · 2024</div>
                </div>
              </div>
              <div className="about-body">
                <h2 className="section-heading" style={{ marginBottom:"2rem" }}>A Body<br /><em>in Motion</em></h2>
                <p>Alessandra Reyes is a Manila-based dancer, choreographer, actor, and researcher whose practice sits at the intersection of embodied knowledge, cultural memory, and performance theory. She holds an MFA in Dance from the University of the Philippines Diliman and is currently completing a PhD in Performance Studies.</p>
                <div className="about-pull-quote">"I am interested in what happens when the archive lives in the body — when history is not written but danced, not read but performed."</div>
                <p>Her choreographic work has been presented at the Cultural Center of the Philippines, the Singapore Arts Festival, and the Goethe-Institut Manila. As an actor, she has appeared in productions with Tanghalang Pilipino and several independent film projects screened at local and international festivals.</p>
                <p>Beyond performance, Alessandra consults with cultural institutions, NGOs, and academic bodies on embodied pedagogy, decolonial arts practice, and movement-based research methodologies. Her essays and critical writing have appeared in Philippine journals and regional arts publications.</p>
                <div className="about-tags">
                  {["Contemporary Dance","Performance Studies","Embodied Research","Filipino Cultural Arts","Decolonial Practice","Movement Pedagogy"].map(t => (
                    <span key={t} className="about-tag">{t}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── DANCE ── */}
      {page === "dance" && (
        <section className="section dance-section" style={{ paddingTop:"5rem" }}>
          <div className="section-inner">
            <div className="section-rule"><span className="section-rule-label">Dance</span><div className="section-rule-line"/><span className="section-rule-num">02</span></div>
            <h2 className="section-heading">The Work<br /><em>in Motion</em></h2>
            <div className="dance-layout">
              <div className="dance-feature">
                <img src="https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=800&q=80" alt="Featured Dance" />
                <div className="dance-feature-caption">
                  <h3>Fragments of the Unsaid</h3>
                  <p>Solo performance · CCP Main Theater · 2024</p>
                </div>
              </div>
              <div className="dance-sidebar">
                {[
                  { num:"01", title:"Fragments of the Unsaid", meta:"Solo · CCP · 2024" },
                  { num:"02", title:"Lupa / Earth", meta:"Ensemble · Singapore Arts Festival · 2023" },
                  { num:"03", title:"After the Archive", meta:"Duet · Goethe-Institut · 2023" },
                  { num:"04", title:"Katawan Series", meta:"Installation Performance · Ateneo · 2022" },
                  { num:"05", title:"The Waiting Body", meta:"Group work · UP Diliman · 2021" },
                  { num:"06", title:"Kapwa", meta:"Community Dance · Various · 2020" },
                ].map(w => (
                  <div key={w.num} className="dance-item" onClick={() => showToast(`Viewing: ${w.title}`)}>
                    <div className="dance-item-num">{w.num}</div>
                    <div className="dance-item-title">{w.title}</div>
                    <div className="dance-item-meta">{w.meta}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── ACTING ── */}
      {page === "acting" && (
        <section className="section acting-section" style={{ paddingTop:"5rem" }}>
          <div className="section-inner">
            <div className="section-rule"><span className="section-rule-label">Acting</span><div className="section-rule-line"/><span className="section-rule-num">03</span></div>
            <h2 className="section-heading">Stage &<br /><em>Screen</em></h2>
            <div className="acting-grid">
              <div className="acting-card feature">
                <img src="https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?w=500&q=80" alt="Featured" />
                <div>
                  <div className="acting-card-type">Stage · Featured</div>
                  <div className="acting-card-title">Noli Me Tangere: The Musical</div>
                  <div className="acting-card-role">Maria Clara — Tanghalang Pilipino, CCP</div>
                  <p style={{ fontSize:"0.82rem", color:"var(--sepia)", lineHeight:1.8, fontWeight:300 }}>Lead role in the landmark production, directed by Nanding Josef. Performed across 12 sold-out shows.</p>
                  <div className="acting-card-year">2023</div>
                </div>
              </div>
              {[
                { type:"Film", title:"Tayo, Sa Gitna ng Gabi", role:"Supporting · Dir. Lav Diaz", year:"2024" },
                { type:"Stage", title:"Ang Pag-uusap ng mga Patay", role:"Ensemble · PETA Theater", year:"2023" },
                { type:"Short Film", title:"Hangganan", role:"Lead · Cinemalaya Entry", year:"2022" },
                { type:"Stage", title:"Hubad na Kaluluwa", role:"Solo performance piece", year:"2022" },
                { type:"Television", title:"Maalaala Mo Kaya", role:"Guest · ABS-CBN", year:"2021" },
              ].map(a => (
                <div key={a.title} className="acting-card" onClick={() => showToast(a.title)}>
                  <div className="acting-card-type">{a.type}</div>
                  <div className="acting-card-title">{a.title}</div>
                  <div className="acting-card-role">{a.role}</div>
                  <div className="acting-card-year">{a.year}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── RESEARCH ── */}
      {page === "research" && (
        <section className="section research-section" style={{ paddingTop:"5rem" }}>
          <div className="section-inner">
            <div className="section-rule"><span className="section-rule-label">Research & Consulting</span><div className="section-rule-line"/><span className="section-rule-num">04</span></div>
            <h2 className="section-heading">Embodied<br /><em>Knowledge</em></h2>
            <div className="research-layout">
              <div className="research-toc">
                <div className="research-toc-label">In this section</div>
                {["PhD Research","Publications","Consulting","Workshops"].map(t => (
                  <div key={t} className="research-toc-item">{t}</div>
                ))}
                <div style={{ marginTop:"2rem", padding:"1.5rem", background:"var(--paper)", borderLeft:"2px solid var(--terracotta)" }}>
                  <div style={{ fontFamily:"var(--font-mono)", fontSize:"0.58rem", letterSpacing:"0.14em", textTransform:"uppercase", color:"var(--terracotta)", marginBottom:"0.5rem" }}>Available for</div>
                  <div style={{ fontSize:"0.82rem", color:"var(--sepia)", lineHeight:2, fontWeight:300 }}>Academic consultations<br />Workshop facilitation<br />Institutional partnerships<br />Keynote speaking</div>
                </div>
              </div>
              <div className="research-entries">
                {[
                  { type:"PhD Research", year:"Ongoing", title:"The Dancing Archive: Embodied Memory and Postcolonial Performance in Contemporary Filipino Dance", abstract:"This dissertation examines how contemporary Filipino choreographers engage with colonial memory through somatic practice, arguing that the dancing body constitutes a living archive that disrupts Western archival epistemologies." },
                  { type:"Publication", year:"2024", title:"Beyond the Notation: Why Philippine Dance Resists the Written Archive", abstract:"Published in the Asian Theatre Journal. Explores the inherent tension between Western dance notation systems and Philippine indigenous movement vocabularies, proposing alternative documentation methodologies rooted in community practice." },
                  { type:"Publication", year:"2023", title:"Kapwa as Choreographic Principle: Relational Ontology in Contemporary Filipino Dance", abstract:"A theoretical framework drawing on Sikolohiyang Pilipino, proposing kapwa (shared identity) as a generative principle for ensemble choreography that resists individualist Western concert dance conventions." },
                  { type:"Consulting", year:"2022–Present", title:"Movement Pedagogy Consultancy — Various Institutions", abstract:"Ongoing advisory work with Goethe-Institut Manila, the National Commission for Culture and the Arts (NCCA), and selected NGOs on integrating somatic practice into arts education and community development programs." },
                ].map(r => (
                  <div key={r.title} className="research-entry">
                    <div className="research-entry-meta">
                      <span className="research-entry-type">{r.type}</span>
                      <span className="research-entry-year">{r.year}</span>
                    </div>
                    <div className="research-entry-title">{r.title}</div>
                    <p className="research-entry-abstract">{r.abstract}</p>
                    <button className="research-entry-link" onClick={() => showToast("Full text available on request")}>Read More →</button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── NOTES ── */}
      {page === "notes" && (
        <section className="section notes-section" style={{ paddingTop:"5rem" }}>
          <div className="section-inner">
            <div className="notes-masthead">
              <div className="notes-masthead-title">Notes</div>
              <div className="notes-masthead-sub">Essays · Reflections · Writing · 2018–Present</div>
            </div>
            <div className="notes-grid">
              <div className="notes-grid-col">
                <div className="note-card featured" onClick={() => showToast("Opening essay...")}>
                  <div className="note-cat">Essay · Featured</div>
                  <div className="note-title">On Forgetting How to Dance: A Meditation on Rest, Grief, and the Body's Refusal</div>
                  <p className="note-excerpt">There is a particular kind of silence that settles into the muscles after long absence from the studio. It is not emptiness — it is accumulation. The body does not forget; it files away...</p>
                  <div className="note-meta">March 2025 · 12 min read</div>
                  <span className="note-read-more">Read →</span>
                </div>
                <div className="note-card" onClick={() => showToast("Opening note...")}>
                  <div className="note-cat">Reflection</div>
                  <div className="note-title">What the Rehearsal Room Teaches That the Classroom Cannot</div>
                  <p className="note-excerpt">I have been thinking about pedagogy again — specifically, about what it means to learn something in the body versus learning it through language...</p>
                  <div className="note-meta">January 2025 · 8 min read</div>
                </div>
                <div className="note-card" onClick={() => showToast("Opening note...")}>
                  <div className="note-cat">Field Notes</div>
                  <div className="note-title">Singapore, October: A Choreographer's Travel Journal</div>
                  <p className="note-excerpt">Day three in Singapore and I am already homesick for a kind of movement that doesn't exist here — or perhaps I mean a relationship to space...</p>
                  <div className="note-meta">October 2024 · 5 min read</div>
                </div>
              </div>
              <div className="notes-grid-col">
                <div className="note-card" onClick={() => showToast("Opening note...")}>
                  <div className="note-cat">Essay</div>
                  <div className="note-title">Decolonising the Stage: Notes Toward a Filipino Feminist Dance Practice</div>
                  <p className="note-excerpt">What would it mean to choreograph from a place of refusal? Not refusal of the audience, but refusal of the inherited grammar of what a dance work is supposed to look like...</p>
                  <div className="note-meta">July 2024 · 15 min read</div>
                </div>
                <div className="note-card" onClick={() => showToast("Opening note...")}>
                  <div className="note-cat">Notebook</div>
                  <div className="note-title">Seventeen Things I Learned from My Lola About How to Move Through a Room</div>
                  <p className="note-excerpt">She never took a dance class in her life. But she knew how to enter a room — which is, I think, the most sophisticated choreographic skill there is...</p>
                  <div className="note-meta">April 2024 · 6 min read</div>
                </div>
                <div className="note-card" onClick={() => showToast("Opening note...")}>
                  <div className="note-cat">Essay</div>
                  <div className="note-title">Against Documentation: On Why I Stopped Filming My Own Rehearsals</div>
                  <p className="note-excerpt">There is something that dies in a movement the moment it is filmed. Not the movement itself — the film captures that with fidelity. What dies is the understanding that this moment was complete...</p>
                  <div className="note-meta">November 2023 · 10 min read</div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── CONTACT ── */}
      {page === "contact" && (
        <section className="section contact-section" style={{ paddingTop:"5rem" }}>
          <div className="section-inner">
            <div className="section-rule"><span className="section-rule-label">Contact</span><div className="section-rule-line"/><span className="section-rule-num">06</span></div>
            <div className="contact-layout">
              <div className="contact-editorial">
                <h2 className="contact-big-quote">"Let's make<br />something<br /><em>together.</em>"</h2>
                <p style={{ fontSize:"0.9rem", color:"var(--sepia)", lineHeight:1.9, marginBottom:"2.5rem", fontWeight:300 }}>Open to collaboration, commissions, research partnerships, consulting engagements, and speaking invitations.</p>
                <div className="contact-channels">
                  {[
                    { label:"Email", value:"hello@alessandrareyes.com" },
                    { label:"Based in", value:"Manila, Philippines" },
                    { label:"Instagram", value:"@alessandra.reyes" },
                    { label:"Response time", value:"Within 3–5 business days" },
                  ].map(c => (
                    <div key={c.label} className="contact-channel">
                      <span className="contact-channel-label">{c.label}</span>
                      <span className="contact-channel-value">{c.value}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="contact-form-side">
                {contactDone ? (
                  <div className="contact-success">
                    <h3>Message received.</h3>
                    <p>Thank you for reaching out. I read every message personally and will reply within a few days.</p>
                    <button className="submit-btn" style={{ marginTop:"2rem" }} onClick={() => setContactDone(false)}>Send another message</button>
                  </div>
                ) : (
                  <>
                    <div className="contact-form-label">Send a message</div>
                    <div className="form-field">
                      <label className="field-label">Your name</label>
                      <input className="field-input" placeholder="Full name" value={form.name} onChange={e => setForm({...form, name:e.target.value})} />
                    </div>
                    <div className="form-field">
                      <label className="field-label">Email address</label>
                      <input type="email" className="field-input" placeholder="your@email.com" value={form.email} onChange={e => setForm({...form, email:e.target.value})} />
                    </div>
                    <div className="form-field">
                      <label className="field-label">Regarding</label>
                      <select className="field-select" value={form.subject} onChange={e => setForm({...form, subject:e.target.value})}>
                        <option value="">Select a topic</option>
                        <option>Dance / Performance Collaboration</option>
                        <option>Acting / Casting</option>
                        <option>Research Partnership</option>
                        <option>Consulting Engagement</option>
                        <option>Speaking / Workshop</option>
                        <option>Press / Media</option>
                        <option>Other</option>
                      </select>
                    </div>
                    <div className="form-field">
                      <label className="field-label">Message</label>
                      <textarea className="field-textarea" placeholder="Tell me about your project or enquiry..." value={form.message} onChange={e => setForm({...form, message:e.target.value})} />
                    </div>
                    <button className="submit-btn" onClick={() => { if(form.name && form.email) setContactDone(true); else showToast("Please enter your name and email."); }}>Send Message →</button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PLATFORM RECOMMENDATION — shown on home */}
      {page === "home" && (
        <section className="platform-section">
          <div className="section-inner">
            <div className="section-rule" style={{ borderColor:"rgba(255,255,255,0.1)" }}>
              <span className="section-rule-label" style={{ color:"var(--terracotta-light)" }}>Platform Recommendation</span>
              <div className="section-rule-line" style={{ background:"rgba(255,255,255,0.08)" }} />
              <span className="section-rule-num" style={{ color:"rgba(255,255,255,0.15)" }}>For Your Domain</span>
            </div>
            <h2 className="section-heading" style={{ color:"var(--cream)", marginBottom:"0.5rem" }}>WordPress, Showit,<br /><em style={{ color:"var(--terracotta-light)" }}>or Custom?</em></h2>
            <p style={{ fontSize:"0.88rem", color:"rgba(250,247,242,0.45)", maxWidth:"560px", lineHeight:1.9, marginBottom:0, fontWeight:300 }}>Given your editorial brief, domain on Namecheap, and drafted content — here's an honest comparison for your specific needs.</p>
            <div className="platform-grid">
              <div className="platform-card recommended">
                <div className="platform-rec-badge">★ Recommended for this project</div>
                <div className="platform-name">Next.js + CMS</div>
                <p className="platform-desc">A custom-built React site (like this prototype) connected to a headless CMS like Sanity or Contentful. You own everything, it loads fast, and the design is 100% yours.</p>
                <ul className="platform-pros">
                  {["Exact editorial aesthetic — no template limits","Fastest performance & best SEO","Full control over layout per page","Notes/blog CMS is elegant and simple","Connects to Namecheap domain in minutes"].map(p => <li key={p} className="platform-pro">{p}</li>)}
                </ul>
                <li className="platform-con">Needs a developer (but you have this prototype already)</li>
                <div className="platform-verdict">Best match for your vision → this prototype is the foundation</div>
              </div>
              <div className="platform-card">
                <div className="platform-name">Showit</div>
                <p className="platform-desc">A drag-and-drop visual builder popular with photographers and creatives. Good-looking out of the box, blog powered by WordPress.</p>
                <ul className="platform-pros">
                  {["No coding needed","Good mobile design control","WordPress blog integration","Connects to Namecheap easily"].map(p => <li key={p} className="platform-pro">{p}</li>)}
                </ul>
                {["Templates limit true editorial uniqueness","$24–$39/month ongoing cost","Performance can be slow","Less suited to research/long-form writing layout"].map(c => <li key={c} className="platform-con">{c}</li>)}
                <div className="platform-verdict">Good DIY option, but templates will constrain your vision</div>
              </div>
              <div className="platform-card">
                <div className="platform-name">WordPress</div>
                <p className="platform-desc">The world's most-used CMS. Flexible with the right theme, but the editorial look requires significant customisation or a premium theme like Uncode or Enfold.</p>
                <ul className="platform-pros">
                  {["Massive plugin ecosystem","Great for Notes/blog section","Self-hostable, low ongoing cost","Easy Namecheap hosting"].map(p => <li key={p} className="platform-pro">{p}</li>)}
                </ul>
                {["Default themes look generic","Premium themes = compromises","Heavier & slower than custom build","Requires maintenance & updates"].map(c => <li key={c} className="platform-con">{c}</li>)}
                <div className="platform-verdict">Best if you want full self-management and Notes is the priority</div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <div>
              <div className="footer-logo">Alessandra Reyes</div>
              <div className="footer-tagline">Artist · Researcher · Writer · Manila</div>
            </div>
            <div className="footer-links">
              {PAGES.map(p => <button key={p} className="footer-link" onClick={() => nav(p)}>{p.charAt(0).toUpperCase()+p.slice(1)}</button>)}
            </div>
          </div>
          <div className="footer-bottom">
            <div className="footer-copy">© 2025 Alessandra Reyes. All rights reserved.</div>
            <div className="footer-copy">Built as a prototype — replace with your domain & content.</div>
          </div>
        </div>
      </footer>

      <div className={`toast${toastVisible?" show":""}`}>{toast}</div>
    </>
  );
}