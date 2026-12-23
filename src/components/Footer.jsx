// Site footer + floating WhatsApp and back-to-top buttons.
export default function Footer() {
  return (
    <>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div className="f-brand">
              <img
                src="/assets/img/keyblocks-logo.webp"
                alt="Keyblocks Strategy Consulting"
                width="190"
                height="44"
              />
              <p>
                A powerful strategic team for SMBs &amp; start-ups — strategy,
                research, digital marketing and technology under one roof.
              </p>
              <div className="f-steps">
                Audit · Plan · Execute · Monitor · Grow
              </div>
              <div className="socials">
                <a
                  href="https://www.facebook.com/keyblocksstrategy/"
                  target="_blank"
                  rel="noopener"
                  aria-label="Facebook"
                >
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/keyblocksstrategy/"
                  target="_blank"
                  rel="noopener"
                  aria-label="Instagram"
                >
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="2" width="20" height="20" rx="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01" />
                  </svg>
                </a>
                <a
                  href="https://in.linkedin.com/company/kbscpl"
                  target="_blank"
                  rel="noopener"
                  aria-label="LinkedIn"
                >
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
                <a
                  href="https://www.youtube.com/@keyblockstrategy"
                  target="_blank"
                  rel="noopener"
                  aria-label="YouTube"
                >
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                    <path d="m10 15 5-3-5-3z" />
                  </svg>
                </a>
                <a
                  href="https://x.com/KeyblocksS"
                  target="_blank"
                  rel="noopener"
                  aria-label="X"
                >
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M4 4l16 16M20 4 4 20" />
                  </svg>
                </a>
              </div>
            </div>
            <div>
              <h5>Strategy</h5>
              <ul>
                <li>
                  <a href="/strategy#business-strategy">Business Strategy</a>
                </li>
                <li>
                  <a href="/strategy#brand-strategy">Brand Strategy</a>
                </li>
                <li>
                  <a href="/strategy#digital-strategy">Digital Strategy</a>
                </li>
                <li>
                  <a href="/strategy#technical-strategy">Technical Strategy</a>
                </li>
                <li>
                  <a href="/strategy#marketing-sales-strategy">
                    Marketing &amp; Sales
                  </a>
                </li>
                <li>
                  <a href="/strategy#operational-strategy">
                    Operational Strategy
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h5>Services</h5>
              <ul>
                <li>
                  <a href="/services#market-research">Research &amp; Audits</a>
                </li>
                <li>
                  <a href="/services#smm-seo-ppc">SMM, SEO, PPC</a>
                </li>
                <li>
                  <a href="/services#website-crm">Website &amp; CRM</a>
                </li>
                <li>
                  <a href="/services#branding">Branding &amp; Content</a>
                </li>
                <li>
                  <a href="/services#sales-workforce">Sales Workforce</a>
                </li>
                <li>
                  <a href="/services#media-pr">Media PR &amp; IR</a>
                </li>
                <li>
                  <a href="/services#it-staffing">IT Staffing</a>
                </li>
              </ul>
            </div>
            <div>
              <h5>Company</h5>
              <ul>
                <li>
                  <a href="/about">About Us</a>
                </li>
                <li>
                  <a href="/products">Products</a>
                </li>
                <li>
                  <a href="/results">Results</a>
                </li>
                <li>
                  <a href="/careers">Careers</a>
                </li>
                <li>
                  <a href="/book-appointment">Book Appointment</a>
                </li>
                <li>
                  <a href="/contact">Contact Us</a>
                </li>
              </ul>
            </div>
            <div className="f-contact-col">
              <h5>Our Offices</h5>
              <ul className="f-contact">
                <li>
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>
                    <b style={{ color: "var(--ink)" }}>Hyderabad (HQ)</b>
                    <br />
                    Gachibowli, Hyderabad – 500081
                  </span>
                </li>
                <li>
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  <span>
                    <b style={{ color: "var(--ink)" }}>California, USA</b>
                    <br />
                    Citrus Heights, CA 95610
                  </span>
                </li>
                <li>
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <a href="tel:+919154160948">+91 91541 60948</a>
                </li>
                <li>
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                  <a href="tel:+19162829450">(916) 282-9450</a>
                </li>
                <li>
                  <svg
                    className="i"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                  <a href="mailto:info@keyblocksstrategy.com">
                    info@keyblocksstrategy.com
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="footer-mid">
            <div className="badges">
              <span className="badge">
                <i>●</i> Startup Telangana
              </span>
              <span className="badge">
                <i>●</i> MSME Registered
              </span>
              <span className="badge">
                <i>#</i>startupindia · DIPP112742
              </span>
              <span className="badge">
                <i>G</i> Google Partner
              </span>
            </div>
            <form className="newsletter" action="/api/form" method="post">
              <input type="hidden" name="form_type" defaultValue="Newsletter" />
              <input
                type="email"
                name="email"
                placeholder="Get growth insights in your inbox"
                required
                aria-label="Email"
              />
              <button className="btn btn-dark btn-plain btn-sm" type="submit">
                Subscribe
              </button>
            </form>
          </div>
          <div className="footer-bottom">
            <span>
              © <span data-year>2026</span> Keyblocks Strategy Consulting Pvt
              Ltd. All rights reserved.
            </span>
            <span>
              <a href="/terms-and-conditions">Terms &amp; Conditions</a> ·{" "}
              <a href="/privacy-policy">Privacy Policy</a>
            </span>
          </div>
        </div>
      </footer>
      <a
        className="wa-float"
        href="https://wa.me/919154160948"
        target="_blank"
        rel="noopener"
        aria-label="Chat on WhatsApp"
      >
        <svg
          className="i"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      </a>
      <button className="to-top" aria-label="Back to top">
        <svg className="ring" viewBox="0 0 52 52">
          <circle cx="26" cy="26" r="24" />
        </svg>
        <svg
          className="i"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M7 17 17 7M7 7h10v10" />
        </svg>
      </button>
    </>
  );
}
