'use client';

import { useState } from 'react';

const services = [
  ['01', 'Brand development', 'Strategy, identity, voice & guidelines'],
  ['02', 'Creative campaigns', 'Ideas built to travel across channels'],
  ['03', 'Media planning', 'Smarter placement, meaningful reach'],
  ['04', 'Digital communications', 'Culture-aware content & connection'],
];

function Wordmark({ footer = false }) {
  return (
    <a className={`wordmark${footer ? ' footer-brand' : ''}`} href="#top" aria-label="PG Global Communications home">
      <span className="mark">PG<span>✳</span></span><span className="wordmark-name">GLOBAL<br />COMMUNICATIONS</span>
    </a>
  );
}

function Project({ className, category, title, description, year, children }) {
  return (
    <a className={`project ${className}`} href="#contact">
      <div className={`project-visual ${className.replace('project-', 'visual-')}`}>
        <span className="project-chip">{category}</span>{children}<span className="project-arrow">↗</span>
      </div>
      <div className="project-meta"><div><h3>{title}</h3><p>{description}</p></div><span>{year}</span></div>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <header className="site-header" id="top">
        <Wordmark />
        <button className="menu-toggle" aria-expanded={menuOpen} aria-controls="main-nav" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMenuOpen(!menuOpen)}><span /><span /></button>
        <nav id="main-nav" className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a href="#work" onClick={closeMenu}>Work</a><a href="#services" onClick={closeMenu}>What we do</a><a href="#about" onClick={closeMenu}>About</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-dot" /> Independent creative agency · Accra, Ghana</p>
            <h1>Make your<br />brand <em>matter.</em></h1>
            <div className="hero-bottom"><p>We build brands and create ideas that move people. Strategy first. Good energy always.</p><a className="circle-link" href="#work" aria-label="Explore our work">↓</a></div>
          </div>
          <div className="hero-art" aria-label="Colorful abstract campaign artwork">
            <div className="art-photo photo-one" /><div className="art-photo photo-two" />
            <div className="art-stamp">GOOD<br />IDEAS<br /><span>TRAVEL.</span></div><div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" />
            <span className="art-caption">PG / 001 — A new point of view</span>
          </div>
          <div className="hero-ticker"><div>BRAND DEVELOPMENT <b>✳</b> CREATIVE CAMPAIGNS <b>✳</b> MEDIA THAT MOVES <b>✳</b> BRAND DEVELOPMENT <b>✳</b> CREATIVE CAMPAIGNS <b>✳</b> MEDIA THAT MOVES <b>✳</b></div></div>
        </section>

        <section className="intro section-pad" id="about">
          <p className="eyebrow">A little about us <span>01 / 04</span></p>
          <div><h2>Big thinking.<br /><span>Human energy.</span></h2><div className="intro-detail"><p>PG Global Communications is a strategic agency for brands ready to move culture forward. We bring sharp thinking, brave creativity and a proper understanding of people together to make brands impossible to ignore.</p><a className="text-link" href="#contact">Get to know us <span>↗</span></a></div></div>
        </section>

        <section className="work-section section-pad" id="work">
          <div className="section-heading"><div><p className="eyebrow">Selected work <span>02 / 04</span></p><h2>Proof in the<br /><em>personality.</em></h2></div><p className="heading-note">Good work gets attention.<br />Great work stays with you.</p></div>
          <div className="project-grid">
            <Project className="project-large" category="Brand development" title="Koko Noir" description="Making local indulgence iconic" year="2025"><div className="cocoa-word">KOKO<br /><i>NOIR</i></div><span className="cocoa-sub">A richer kind of everyday.</span></Project>
            <Project className="project-small" category="Campaign · Digital" title="Fresh Start" description="A little more colour in your day" year="2025"><div className="citrus-sun" /><div className="citrus-type">FRESH<br />LOOK.<br /><i>FRESH</i><br />START.</div></Project>
            <Project className="project-small project-offset" category="Strategy · Media" title="City Frequency" description="Finding the sound of the city" year="2024"><div className="sound-lines">{Array.from({ length: 15 }, (_, i) => <i key={i} />)}</div><div className="sound-type">TURN<br />IT <em>UP.</em></div></Project>
            <div className="work-note"><span className="asterisk">✳</span><p>Every brand has a next chapter.<br />Let’s make yours a good one.</p><a className="text-link" href="#contact">Start a project <span>↗</span></a></div>
          </div>
        </section>

        <section className="services-section section-pad" id="services">
          <div className="section-heading"><div><p className="eyebrow">What we do <span>03 / 04</span></p><h2>From first spark<br />to <em>full impact.</em></h2></div><p className="heading-note">The right mix of clarity,<br />creativity and reach.</p></div>
          <div className="services-list">{services.map(([number, name, detail]) => <a href="#contact" key={number}><span className="service-num">{number}</span><span className="service-name">{name}</span><span className="service-desc">{detail}</span><span className="service-arrow">↗</span></a>)}</div>
        </section>

        <section className="cta-section" id="contact"><div className="cta-spark">✳</div><p className="eyebrow">Have a good one in mind?</p><h2>Let’s make<br /><em>some noise.</em></h2><a className="cta-button" href="mailto:hello@pgglobalcommunications.com">Tell us about it <span>↗</span></a><p className="cta-location">Ofankor, Accra · Ghana</p></section>
      </main>

      <footer className="site-footer">
        <div className="footer-top"><Wordmark footer /><p>Strategy with personality.<br />Ideas with a little more life.</p><div className="footer-social"><span>Find us around</span><a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram ↗</a><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a><a href="https://www.facebook.com/" target="_blank" rel="noreferrer">Facebook ↗</a></div></div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} PG Global Communications</span><span>Ofankor, Accra, Ghana</span><a href="mailto:hello@pgglobalcommunications.com">hello@pgglobalcommunications.com</a></div>
      </footer>
    </>
  );
}
