"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const sections = ["home", "features", "jobs", "blogs", "contact"];

export default function Header() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 140;

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (!element) {
          return;
        }

        const { offsetTop, offsetHeight } = element;
        if (
          scrollPosition >= offsetTop &&
          scrollPosition < offsetTop + offsetHeight
        ) {
          setActiveSection(section);
        }
      });
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a
          href="#home"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          <Image
            src="/fastflytech-logo.png"
            alt="FastFlytech logo"
            className="brand-logo"
            width={220}
            height={62}
            priority
          />
        </a>

        <nav className="nav">
          <a
            href="#home"
            className={activeSection === "home" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("home");
            }}
          >
            Home
          </a>
          <a
            href="#features"
            className={activeSection === "features" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("features");
            }}
          >
            Services
          </a>
          <a
            href="#jobs"
            className={activeSection === "jobs" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("jobs");
            }}
          >
            Why Us
          </a>
          <a
            href="#blogs"
            className={activeSection === "blogs" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("blogs");
            }}
          >
            Work
          </a>
          <a
            href="#contact"
            className={activeSection === "contact" ? "active" : ""}
            onClick={(e) => {
              e.preventDefault();
              scrollToSection("contact");
            }}
          >
            Contact
          </a>
        </nav>
      </div>
    </header>
  );
}
