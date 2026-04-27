"use client";

export default function Contact() {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(
      "Thanks for reaching out to FastFlytech. We will connect with you soon.",
    );
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-shell contact-container">
        <div className="contact-info">
          <p className="section-kicker section-kicker--light">Contact</p>
          <h2>Tell us what you need. We will suggest a simple launch plan.</h2>
          <p className="contact-lead">
            Share your website, app, or marketing requirement. We will help you
            understand the best next step, expected scope, and a practical way
            to move quickly.
          </p>
          <p>
            Website redesigns, new business websites, mobile apps, SEO, and ad
            landing pages are welcome.
          </p>
          <p className="contact-email">
            Email: <a href="mailto:contact@fastflytech.com">contact@fastflytech.com</a>
          </p>
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Your Name"
              aria-label="Your Name"
              required
            />
            <input
              type="tel"
              placeholder="Phone or WhatsApp Number"
              aria-label="Phone or WhatsApp Number"
              required
            />
            <select aria-label="Service Needed" defaultValue="" required>
              <option value="" disabled>
                Service Needed
              </option>
              <option>Website Development</option>
              <option>Mobile App Development</option>
              <option>Digital Marketing</option>
              <option>Website Redesign</option>
              <option>Not Sure Yet</option>
            </select>
            <textarea
              placeholder="Tell us about your business and what you want to build"
              aria-label="Tell us about your project"
              required
            ></textarea>
            <button type="submit">Request Consultation</button>
          </form>
        </div>

        <div className="contact-panel">
          <div className="contact-panel__card">
            <p className="preview-card__tag">FastFlytech</p>
            <h3>A sharper online presence for growing businesses.</h3>
            <p>
              We help you move from idea to launch with a clear structure,
              professional design, and the right digital tools for your
              customers.
            </p>
            <ul className="contact-points">
              <li>Website and landing page design</li>
              <li>Mobile app planning and development</li>
              <li>SEO, ads, and conversion-focused marketing support</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
