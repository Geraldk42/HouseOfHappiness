"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

/* =============================================
   SVG Icon Components 
   ============================================= */

function IconArrowRight() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function IconTwitter() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function IconTikTok() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.51a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.68a8.18 8.18 0 0 0 3.76.92V6.12a4.83 4.83 0 0 1 0 .57z" />
    </svg>
  );
}

function IconPinterest() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0a12 12 0 0 0-4.373 23.178c-.07-.612-.134-1.552.028-2.22l1.163-4.927s-.297-.594-.297-1.472c0-1.38.8-2.41 1.795-2.41.847 0 1.255.635 1.255 1.396 0 .85-.542 2.123-.82 3.304-.234.984.494 1.787 1.466 1.787 1.758 0 3.11-1.854 3.11-4.528 0-2.368-1.702-4.024-4.136-4.024-2.817 0-4.47 2.113-4.47 4.296 0 .851.328 1.764.737 2.261a.297.297 0 0 1 .068.284l-.275 1.119c-.043.182-.144.22-.333.132-1.243-.578-2.02-2.396-2.02-3.856 0-3.14 2.28-6.024 6.579-6.024 3.455 0 6.138 2.462 6.138 5.753 0 3.433-2.163 6.197-5.168 6.197-1.009 0-1.958-.525-2.283-1.143l-.621 2.367c-.225.868-.833 1.955-1.241 2.616A12 12 0 1 0 12 0z" />
    </svg>
  );
}

function IconMail() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

function IconPhone() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

/* =============================================
   Data
   ============================================= */

const services = [
  {
    id: "weddings",
    name: "Weddings",
    description:
      "Transform your dream wedding into an unforgettable reality with our bespoke styling, from intimate ceremonies to grand celebrations.",
    image: "/wedding.png",
  },
  {
    id: "baby-showers",
    name: "Baby Showers",
    description:
      "Celebrate the arrival of your little one with enchanting setups, whimsical decor, and every precious detail planned to perfection.",
    image: "/babyshower.png",
  },
  {
    id: "birthdays",
    name: "Birthdays",
    description:
      "From milestone celebrations to themed extravaganzas, we create birthday experiences that sparkle with joy and wonder.",
    image: "/birthday.png",
  },
  {
    id: "picnics",
    name: "Luxury Picnics",
    description:
      "Elevate your outdoor experience with our curated luxury picnic setups — complete with gourmet styling and dreamy aesthetics.",
    image: "/picnic.png",
  },
  {
    id: "corporate",
    name: "Corporate Events",
    description:
      "Make a lasting impression with polished, professional event styling that reflects your brand's excellence and sophistication.",
    image: "/corporate.png",
  },
];

const socials = [
  { name: "Instagram", icon: <IconInstagram />, href: "" },
  { name: "Facebook", icon: <IconFacebook />, href: "#" },
  { name: "X (Twitter)", icon: <IconTwitter />, href: "#" },
  { name: "TikTok", icon: <IconTikTok />, href: "#" },
  { name: "Pinterest", icon: <IconPinterest />, href: "#" },
];

/* =============================================
   Main Page Component
   ============================================= */

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMobile = () => setMobileOpen(false);

  return (
    <>
      {/* ── Navbar ── */}
      <nav id="navbar" className={`navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-inner">
          <a href="#" className="nav-brand" aria-label="House of Happiness Home">
            House of Happiness
          </a>

          <button
            className={`nav-toggle ${mobileOpen ? "active" : ""}`}
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            <span />
            <span />
            <span />
          </button>

          <ul className={`nav-links ${mobileOpen ? "open" : ""}`}>
            <li><a href="#services" onClick={closeMobile}>Services</a></li>
            <li><a href="#contact" onClick={closeMobile}>Contact</a></li>
            <li><a href="#socials" onClick={closeMobile}>Socials</a></li>
            <li><a href="#" onClick={closeMobile}>Merch</a></li>
          </ul>
        </div>
      </nav>

      {/* ── Hero ── */}
      <section className="hero" id="hero">
        <Image
          src="/HOH_logo.png"
          alt="House of Happiness logo"
          width={180}
          height={180}
          className="hero-logo"
          priority
        />

        <h1 className="hero-title">
          House of Happiness
          <br />
          <span style={{ fontSize: "0.45em", letterSpacing: "0.08em", fontWeight: 400, opacity: 1, textTransform: "uppercase" as const }}>
            EVENTS &amp; DECORS CO.
          </span>
        </h1>

        <div className="hero-divider" />

        <p className="hero-vision">
          Styled with Love, Designed by Happiness
        </p>

        <div className="hero-cta">
          <a href="#services" className="btn-primary">
            Explore Our Services
            <IconArrowRight />
          </a>
        </div>
      </section>

      {/* ── Services ── */}
      <section className="section services" id="services">
        <div className="section-header">
          <span className="section-label">What We Do</span>
          <h2
            className="section-title"
            style={{ fontFamily: "var(--font-display, serif)" }}
          >
            Our Services
          </h2>
          <p className="section-subtitle">
            Every occasion deserves to be extraordinary. We craft immersive
            experiences that leave lasting impressions.
          </p>
        </div>

        <div className="services-grid">
          {services.map((svc) => (
            <article key={svc.id} className="service-card" id={`service-${svc.id}`}>
              <div className="service-image-wrapper">
                <Image
                  src={svc.image}
                  alt={`${svc.name} event styling by House of Happiness`}
                  width={640}
                  height={480}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
                <div className="service-image-overlay" />
              </div>
              <div className="service-content">
                <h3 className="service-name">{svc.name}</h3>
                <p className="service-description">{svc.description}</p>
                <a href="#contact" className="service-link">
                  Get a Quote <IconArrowRight />
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Contact ── */}
      <section className="section contact" id="contact">
        <div className="section-header">
          <span className="section-label">Get in Touch</span>
          <h2
            className="section-title"
            style={{ fontFamily: "var(--font-display, serif)" }}
          >
            Let&apos;s Create Magic Together
          </h2>
          <p className="section-subtitle">
            Tell us about your event and we&apos;ll bring your vision to life
            with our signature touch of happiness.
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-box">
            <form className="contact-form" id="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    placeholder="Jane Doe"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    placeholder="jane@example.com"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label htmlFor="phone">Phone Number</label>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="+254 700 000 000"
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="event-type">Event Type</label>
                  <select id="event-type" defaultValue="">
                    <option value="" disabled>
                      Select an event type
                    </option>
                    <option value="wedding">Wedding</option>
                    <option value="baby-shower">Baby Shower</option>
                    <option value="birthday">Birthday</option>
                    <option value="picnic">Luxury Picnic</option>
                    <option value="corporate">Corporate Event</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label htmlFor="message">Tell Us About Your Vision</label>
                <textarea
                  id="message"
                  placeholder="Describe your dream event..."
                  rows={5}
                />
              </div>

              <button type="submit" className="btn-submit" id="submit-btn">
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* ── Socials ── */}
      <section className="section socials" id="socials">
        <div className="section-header">
          <span className="section-label">Stay Connected</span>
          <h2
            className="section-title"
            style={{ fontFamily: "var(--font-display, serif)" }}
          >
            Follow Our Journey
          </h2>
          <p className="section-subtitle">
            Get inspired by our latest creations, behind-the-scenes moments, and
            styling tips across our social platforms.
          </p>
        </div>

        <div className="socials-grid">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.href}
              className="social-card"
              target="_blank"
              rel="noopener noreferrer"
              id={`social-${s.name.toLowerCase().replace(/[\s()]/g, "")}`}
            >
              <span className="social-icon">{s.icon}</span>
              <span className="social-name">{s.name}</span>
            </a>
          ))}
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="footer" id="footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <div
              className="footer-brand-name"
              style={{ fontFamily: "var(--font-display, serif)" }}
            >
              House of Happiness
            </div>
            <p className="footer-tagline">
              Styled with Love, Designed by Happiness
            </p>
          </div>

          <div className="footer-socials">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                className="footer-social-link"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit our ${s.name}`}
              >
                {s.icon}
              </a>
            ))}
          </div>

          <div className="footer-links">
            <a href="#services">Services</a>
            <a href="#">Merch</a>
            <a href="#contact">Contact</a>
            <a href="#socials">Socials</a>
            <a href="#">Privacy Policy</a>
          </div>

          <div className="footer-divider" />

          <p className="footer-bottom">
            &copy; {new Date().getFullYear()} House of Happiness. All rights
            reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
