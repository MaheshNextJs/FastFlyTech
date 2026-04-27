export default function Blogs() {
  return (
    <section id="blogs" className="blogs-section">
      <div className="section-shell">
        <div className="section-heading">
          <p className="section-kicker">Work preview</p>
          <h2>Digital solutions for the moments where customers decide who to trust.</h2>
          <p className="lead">
            Whether you need a brand-new website, a mobile app, or a marketing
            push, we shape the experience around your customer journey.
          </p>
        </div>

        <div className="preview-grid">
          <article className="preview-card">
            <p className="preview-card__tag">Website launch</p>
            <h3>Service business website that turns visitors into calls</h3>
            <p>
              Clear homepage, service pages, enquiry CTA, WhatsApp flow,
              responsive design, and SEO-friendly structure.
            </p>
          </article>

          <article className="preview-card">
            <p className="preview-card__tag">App and marketing</p>
            <h3>Mobile app experience backed by digital campaigns</h3>
            <p>
              Smooth screens for customers, simple admin workflows, landing
              pages for ads, and content direction for growth.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
