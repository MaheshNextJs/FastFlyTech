"use client";

import Image from "next/image";

export default function Hero() {
  const handleScrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    e.preventDefault();
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="home" className="hero">
      <div className="hero-overlay" />
      <div className="hero-orb hero-orb--one" aria-hidden="true" />
      <div className="hero-orb hero-orb--two" aria-hidden="true" />

      <div className="hero-inner">
        <div className="hero-copy-block">
          <p className="hero-eyebrow">Websites, apps, and digital growth</p>
          <h1>We build online experiences that make customers trust your business fast.</h1>
          <p className="hero-copy">
            FastFlytech creates premium business websites, mobile apps, and
            digital marketing systems for brands that want to look professional,
            get found online, and turn visitors into real enquiries.
          </p>

          <div className="hero-actions">
            <a
              href="#contact"
              className="button button-primary"
              onClick={(e) => handleScrollToSection(e, "contact")}
            >
              Get Free Consultation
            </a>
            <a
              href="#features"
              className="button button-secondary"
              onClick={(e) => handleScrollToSection(e, "features")}
            >
              Explore Services
            </a>
          </div>

          <div className="hero-metrics">
            <div className="hero-metric">
              <strong>Business-ready launch</strong>
              <span>Modern websites and apps built for real customer action</span>
            </div>
            <div className="hero-metric">
              <strong>Growth support</strong>
              <span>SEO, ads, and content direction after the site goes live</span>
            </div>
          </div>
        </div>

        <div className="hero-visual" aria-hidden="true">
          <div className="hero-showcase">
            <div className="hero-showcase__top">
              <div className="hero-window-dots">
                <span />
                <span />
                <span />
              </div>
              <span>Client launch board</span>
            </div>

            <div className="hero-browser">
              <div className="hero-browser__nav">
                <Image
                  src="/fastflytech-logo.png"
                  alt=""
                  width={180}
                  height={50}
                  className="hero-card__logo"
                />
                <span>Launch ready</span>
              </div>
              <div className="hero-browser__hero">
                <p>Premium Website</p>
                <strong>Turn visits into enquiries</strong>
                <div className="hero-browser__cta">Book Consultation</div>
              </div>
            </div>

            <div className="hero-service-grid">
              <div>
                <span>01</span>
                <strong>Website</strong>
              </div>
              <div>
                <span>02</span>
                <strong>Mobile App</strong>
              </div>
              <div>
                <span>03</span>
                <strong>SEO + Ads</strong>
              </div>
            </div>
          </div>

          <div className="hero-support-row">
            <div className="hero-phone-card">
              <div className="hero-phone-card__screen">
                <span>App</span>
                <strong>Booking flow</strong>
                <p>Website consultation</p>
                <div className="hero-phone-card__row">
                  <small>Today</small>
                  <b>4:30 PM</b>
                </div>
                <div className="hero-phone-card__chips">
                  <em>Design</em>
                  <em>SEO</em>
                </div>
                <div className="hero-phone-card__button">Confirm</div>
              </div>
            </div>

            <div className="hero-proof-card">
              <p>Built for growth</p>
              <strong>Trust, leads, and repeat customers</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
