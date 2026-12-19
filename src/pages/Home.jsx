// Home page — converted from the static build. Edit content directly in this JSX.
export default function Home() {
  return (
    <>
      <nav className="rail" aria-label="Page sections">
        <div className="rail-line">
          <i></i>
        </div>
        <a href="#hero" data-label="Home"></a>
        <a href="#highlights" data-label="Highlights"></a>
        <a href="#strategy" data-label="Strategy"></a>
        <a href="#impact" data-label="Before / After"></a>
        <a href="#services" data-label="Services"></a>
        <a href="#trending" data-label="Trending"></a>
        <a href="#results" data-label="Results"></a>
        <a href="#process" data-label="Process"></a>
        <a href="#clients" data-label="Clients"></a>
        <a href="#cta" data-label="Start"></a>
      </nav>

      <section className="h3-hero" id="hero">
        <canvas className="gl-hero" id="glHero" aria-hidden="true"></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <span className="pill" data-reveal>
              <span className="live"></span> AI-powered strategy consulting · Hyderabad · USA
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>Boost your brand.</span>
              </span>
              <span className="ln">
                <span data-split>Scale with</span>{' '}
                <span className="rot">
                  <b>AI.</b>
                  <b>strategy.</b>
                  <b>data.</b>
                  <b>creativity.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              We build the <b>key blocks of growth</b> for SMBs &amp; start-ups — strategy, research, 360° digital
              marketing, websites, CRM and AI automation — stacked by one dedicated team.
            </p>
            <div className="btn-group" data-reveal style={{ '--d': '500' }}>
              <a className="btn btn-red" href="/book-appointment?type=audit">
                Get FREE Business Audit
                <span className="ic">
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
                </span>
              </a>
              <a className="btn btn-light" href="/book-appointment">
                Book Appointment
                <span className="ic">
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
                </span>
              </a>
            </div>
            <div className="h3-proof" data-reveal style={{ '--d': '650' }}>
              <div>
                <b data-count="80">0</b>
                <b>+</b>
                <small>Active clients</small>
              </div>
              <div>
                <b data-count="1002">0</b>
                <b>%</b>
                <small>Footprint growth</small>
              </div>
              <div>
                <b>4</b>
                <small>Countries served</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D key blocks">
            <div className="stage" id="heroStage">
              <div
                className="cube red"
                style={{ '--x': '0', '--y': '2', '--z': '0', '--i': '9' }}
                data-label="AI"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '0', '--i': '6' }} data-label="SEO"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '1', '--z': '0', '--i': '7' }}
                data-label="CRM"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '1', '--i': '8' }} data-label=""></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '0' }} data-label=""></div>
              <div className="cube" style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '1' }} data-label="ADS"></div>
              <div
                className="cube red"
                style={{ '--x': '2', '--y': '0', '--z': '0', '--i': '2' }}
                data-label="PR"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '1', '--i': '3' }} data-label=""></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '0', '--z': '1', '--i': '4' }}
                data-label="WEB"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '2', '--i': '5' }} data-label="BRAND"></div>
              <div className="shadow"></div>
            </div>
            <div className="chip3 c1">
              <span className="mi">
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
                  <path d="m22 7-8.5 8.5-5-5L2 17" />
                  <path d="M16 7h6v6" />
                </svg>
              </span>
              <div>
                <b>+2.5 Lacs</b>
                <small>Leads generated</small>
              </div>
            </div>
            <div className="chip3 c2">
              <span className="mi">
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
                  <path d="M12 8V4H8" />
                  <rect x="4" y="8" width="16" height="12" rx="2" />
                  <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
                </svg>
              </span>
              <div>
                <b>AI ChatBots</b>
                <small>WhatsApp · RCS · Web</small>
              </div>
            </div>
            <div className="chip3 c3">
              <span className="mi">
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
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
                </svg>
              </span>
              <div>
                <b>Google Partner</b>
                <small>Startup India · MSME</small>
              </div>
            </div>
            <span className="hint3">Move your mouse · drag to rotate · hover a block</span>
          </div>
        </div>
      </section>

      <div className="conveyor" aria-label="Our highlights">
        <div className="cv-label">
          <span className="live"></span> Our highlights
        </div>
        <div className="cv-stage">
          <div className="cv-row">
            <div className="cv-track">
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                    <path d="m3 11 18-5v12L3 14v-3z" />
                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                  </svg>
                </span>
                <span>
                  <b>Digital Marketing</b>
                  <small>SEO · Google · Meta Ads</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <circle cx="13.5" cy="6.5" r="1" />
                    <circle cx="17.5" cy="10.5" r="1" />
                    <circle cx="8.5" cy="7.5" r="1" />
                    <circle cx="6.5" cy="12.5" r="1" />
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z" />
                  </svg>
                </span>
                <span>
                  <b>Brand Designing</b>
                  <small>Logo · Identity · Story</small>
                </span>
              </a>
              <a className="hc dark" href="/services">
                <span className="hc-ico">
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M9 15l2 2 4-4" />
                  </svg>
                </span>
                <span>
                  <b>Audit Reports</b>
                  <small>Digital · SEO · Market</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                </span>
                <span>
                  <b>Social Media Marketing</b>
                  <small>Reels · Content · Paid</small>
                </span>
              </a>
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                </span>
                <span>
                  <b>Outdoor Marketing</b>
                  <small>Hoardings · Signage · OOH</small>
                </span>
              </a>
              <a className="hc dark" href="/services">
                <span className="hc-ico">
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
                    <path d="M12 8V4H8" />
                    <rect x="4" y="8" width="16" height="12" rx="2" />
                    <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
                  </svg>
                </span>
                <span>
                  <b>Website Development &amp; CRM</b>
                  <small>Sites · CRM · Integrations</small>
                </span>
              </a>
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                    <path d="m3 11 18-5v12L3 14v-3z" />
                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                  </svg>
                </span>
                <span>
                  <b>Digital Marketing</b>
                  <small>SEO · Google · Meta Ads</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <circle cx="13.5" cy="6.5" r="1" />
                    <circle cx="17.5" cy="10.5" r="1" />
                    <circle cx="8.5" cy="7.5" r="1" />
                    <circle cx="6.5" cy="12.5" r="1" />
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z" />
                  </svg>
                </span>
                <span>
                  <b>Brand Designing</b>
                  <small>Logo · Identity · Story</small>
                </span>
              </a>
              <a className="hc dark" href="/services">
                <span className="hc-ico">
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M9 15l2 2 4-4" />
                  </svg>
                </span>
                <span>
                  <b>Audit Reports</b>
                  <small>Digital · SEO · Market</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                </span>
                <span>
                  <b>Social Media Marketing</b>
                  <small>Reels · Content · Paid</small>
                </span>
              </a>
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                </span>
                <span>
                  <b>Outdoor Marketing</b>
                  <small>Hoardings · Signage · OOH</small>
                </span>
              </a>
              <a className="hc dark" href="/services">
                <span className="hc-ico">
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
                    <path d="M12 8V4H8" />
                    <rect x="4" y="8" width="16" height="12" rx="2" />
                    <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
                  </svg>
                </span>
                <span>
                  <b>Website Development &amp; CRM</b>
                  <small>Sites · CRM · Integrations</small>
                </span>
              </a>
            </div>
          </div>
          <div className="cv-row rev">
            <div className="cv-track">
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </span>
                <span>
                  <b>SEO &amp; AI Search</b>
                  <small>Rank on Google &amp; AI</small>
                </span>
              </a>
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                </span>
                <span>
                  <b>WhatsApp Marketing</b>
                  <small>Bulk · API · Bots</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                  </svg>
                </span>
                <span>
                  <b>Websites &amp; CRM</b>
                  <small>Fast · SEO-ready</small>
                </span>
              </a>
              <a className="hc dark" href="/services">
                <span className="hc-ico">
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>Media PR</b>
                  <small>Press · Investors</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <path d="m22 7-8.5 8.5-5-5L2 17" />
                    <path d="M16 7h6v6" />
                  </svg>
                </span>
                <span>
                  <b>Performance Ads</b>
                  <small>Leads, not likes</small>
                </span>
              </a>
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                    <path d="m12 2 10 5-10 5L2 7z" />
                    <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                <span>
                  <b>IT Staffing</b>
                  <small>Tech teams on demand</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </span>
                <span>
                  <b>SEO &amp; AI Search</b>
                  <small>Rank on Google &amp; AI</small>
                </span>
              </a>
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                </span>
                <span>
                  <b>WhatsApp Marketing</b>
                  <small>Bulk · API · Bots</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                  </svg>
                </span>
                <span>
                  <b>Websites &amp; CRM</b>
                  <small>Fast · SEO-ready</small>
                </span>
              </a>
              <a className="hc dark" href="/services">
                <span className="hc-ico">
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>Media PR</b>
                  <small>Press · Investors</small>
                </span>
              </a>
              <a className="hc " href="/services">
                <span className="hc-ico">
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
                    <path d="m22 7-8.5 8.5-5-5L2 17" />
                    <path d="M16 7h6v6" />
                  </svg>
                </span>
                <span>
                  <b>Performance Ads</b>
                  <small>Leads, not likes</small>
                </span>
              </a>
              <a className="hc red" href="/services">
                <span className="hc-ico">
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
                    <path d="m12 2 10 5-10 5L2 7z" />
                    <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                <span>
                  <b>IT Staffing</b>
                  <small>Tech teams on demand</small>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      <section className="sec" id="highlights">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>★</em> Spotlight
            </span>
            <h2>
              Six ways we <span className="hl">boost your brand.</span>
            </h2>
            <p>Hover or tap a panel to explore what we do best.</p>
          </div>
          <div className="spot-panels" id="spotPanels" data-reveal>
            <div className="sp on t-red" tabIndex="0">
              <span className="sp-n">01</span>
              <span className="sp-v">Digital Marketing</span>
              <div className="sp-body">
                <div className="sp-copy">
                  <span className="sp-ico">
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
                      <path d="m3 11 18-5v12L3 14v-3z" />
                      <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                    </svg>
                  </span>
                  <h3>Digital Marketing</h3>
                  <p>
                    360° campaigns across search, social, GMB and performance ads on Meta &amp; Google — turning clicks
                    into customers.
                  </p>
                  <div className="sp-tags">
                    <span>SEO</span>
                    <span>Google Ads</span>
                    <span>Meta Ads</span>
                    <span>GMB</span>
                  </div>
                  <a className="link-arrow" href="/services#smm-seo-ppc">
                    Explore
                    <span className="ic">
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
                    </span>
                  </a>
                </div>
                <div className="sp-viz v-bars">
                  <i style={{ '--h': '30%' }}></i>
                  <i style={{ '--h': '45%' }}></i>
                  <i style={{ '--h': '40%' }}></i>
                  <i style={{ '--h': '62%' }}></i>
                  <i style={{ '--h': '58%' }}></i>
                  <i style={{ '--h': '80%' }}></i>
                  <i style={{ '--h': '96%' }}></i>
                  <em>ROI ▲</em>
                </div>
              </div>
            </div>
            <div className="sp t-dark" tabIndex="0">
              <span className="sp-n">02</span>
              <span className="sp-v">Brand Designing</span>
              <div className="sp-body">
                <div className="sp-copy">
                  <span className="sp-ico">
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
                      <circle cx="13.5" cy="6.5" r="1" />
                      <circle cx="17.5" cy="10.5" r="1" />
                      <circle cx="8.5" cy="7.5" r="1" />
                      <circle cx="6.5" cy="12.5" r="1" />
                      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z" />
                    </svg>
                  </span>
                  <h3>Brand Designing</h3>
                  <p>
                    Logos, brand identity, brand story and creative content that make your business instantly
                    recognisable.
                  </p>
                  <div className="sp-tags">
                    <span>Logo</span>
                    <span>Identity</span>
                    <span>Brand kit</span>
                    <span>Content</span>
                  </div>
                  <a className="link-arrow" href="/services#branding">
                    Explore
                    <span className="ic">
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
                    </span>
                  </a>
                </div>
                <div className="sp-viz v-brand">
                  <b>Aa</b>
                  <i></i>
                  <i></i>
                  <i></i>
                  <i></i>
                </div>
              </div>
            </div>
            <div className="sp t-light" tabIndex="0">
              <span className="sp-n">03</span>
              <span className="sp-v">Audit Reports</span>
              <div className="sp-body">
                <div className="sp-copy">
                  <span className="sp-ico">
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
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6M9 15l2 2 4-4" />
                    </svg>
                  </span>
                  <h3>Audit Reports</h3>
                  <p>
                    Feasibility &amp; viability, digital, SEO, competitor and ground "0" audit reports — with a clear
                    action plan.
                  </p>
                  <div className="sp-tags">
                    <span>Digital audit</span>
                    <span>SEO audit</span>
                    <span>Market feasibility</span>
                  </div>
                  <a className="link-arrow" href="/book-appointment?type=audit">
                    Get FREE audit
                    <span className="ic">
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
                    </span>
                  </a>
                </div>
                <div className="sp-viz v-audit">
                  <div className="doc">
                    <span className="ln ok">Website speed</span>
                    <span className="ln ok">SEO health</span>
                    <span className="ln">Social presence</span>
                    <span className="ln ok">Reputation</span>
                  </div>
                  <div className="score">
                    <svg viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.9" />
                      <circle className="v" cx="18" cy="18" r="15.9" />
                    </svg>
                    <b>86</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="sp t-red" tabIndex="0">
              <span className="sp-n">04</span>
              <span className="sp-v">Social Media Marketing</span>
              <div className="sp-body">
                <div className="sp-copy">
                  <span className="sp-ico">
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
                  </span>
                  <h3>Social Media Marketing</h3>
                  <p>
                    Content calendars, reels, community management and paid social on Instagram, Facebook, LinkedIn
                    &amp; YouTube.
                  </p>
                  <div className="sp-tags">
                    <span>Reels</span>
                    <span>Content</span>
                    <span>Paid social</span>
                    <span>Community</span>
                  </div>
                  <a className="link-arrow" href="/services#smm-seo-ppc">
                    Explore
                    <span className="ic">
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
                    </span>
                  </a>
                </div>
                <div className="sp-viz v-social">
                  <div className="post">
                    <div className="ph"></div>
                    <div className="act">
                      ♥ <b>2.4k</b> · 💬 186
                    </div>
                  </div>
                  <span className="heart h1">♥</span>
                  <span className="heart h2">♥</span>
                  <span className="heart h3">♥</span>
                </div>
              </div>
            </div>
            <div className="sp t-dark" tabIndex="0">
              <span className="sp-n">05</span>
              <span className="sp-v">Outdoor Marketing</span>
              <div className="sp-body">
                <div className="sp-copy">
                  <span className="sp-ico">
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
                  </span>
                  <h3>Outdoor Marketing</h3>
                  <p>
                    Hoardings, signage, transit branding, interior &amp; outdoor design and on-ground activations that
                    get noticed.
                  </p>
                  <div className="sp-tags">
                    <span>Hoardings</span>
                    <span>Signage</span>
                    <span>OOH</span>
                    <span>Activations</span>
                  </div>
                  <a className="link-arrow" href="/services#branding">
                    Explore
                    <span className="ic">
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
                    </span>
                  </a>
                </div>
                <div className="sp-viz v-ooh">
                  <div className="board">
                    <span>YOUR BRAND</span>
                    <small>Seen by thousands daily</small>
                  </div>
                  <i className="pole"></i>
                  <i className="pole r"></i>
                </div>
              </div>
            </div>
            <div className="sp t-light" tabIndex="0">
              <span className="sp-n">06</span>
              <span className="sp-v">Website Development &amp; CRM</span>
              <div className="sp-body">
                <div className="sp-copy">
                  <span className="sp-ico">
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
                      <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                    </svg>
                  </span>
                  <h3>Website Development &amp; CRM Integration</h3>
                  <p>
                    Creative, high-performing websites with Sales &amp; Marketing CRM, chat, IVR and sales-tool
                    integrations — so every lead is captured.
                  </p>
                  <div className="sp-tags">
                    <span>Websites</span>
                    <span>CRM</span>
                    <span>Chat &amp; IVR</span>
                    <span>Integrations</span>
                  </div>
                  <a className="link-arrow" href="/services#website-crm">
                    Explore
                    <span className="ic">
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
                    </span>
                  </a>
                </div>
                <div className="sp-viz v-web">
                  <div className="win">
                    <div className="bar">
                      <i></i>
                      <i></i>
                      <i></i>
                      <span>yourbrand.com</span>
                    </div>
                    <div className="pg">
                      <b></b>
                      <span></span>
                      <span className="s"></span>
                      <em>Enquire now</em>
                    </div>
                  </div>
                  <div className="lead">New lead → CRM ✅</div>
                  <div className="crm">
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
                      <path d="m12 2 10 5-10 5L2 7z" />
                      <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                    </svg>{' '}
                    CRM
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="strategy">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>01</em> Strategy consulting
            </span>
            <h2>
              Strategy that <span className="hl">thinks ahead.</span>
            </h2>
            <p>Six strategy practices, wired into one growth brain. Hover any block to see how it connects.</p>
          </div>
          <div className="hub" id="hub">
            <svg className="hub-lines" aria-hidden="true"></svg>
            <div className="hub-col">
              <a href="/strategy#business-strategy" className="sbox" data-reveal="left">
                <span className="sb-ico">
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
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </span>
                <div>
                  <h3>Business Strategy</h3>
                  <p>
                    Tailored strategic solutions to drive sustainable growth, competitiveness, with long-term success.
                  </p>
                </div>
              </a>
              <a href="/strategy#brand-strategy" className="sbox" data-reveal="left" style={{ '--d': '120' }}>
                <span className="sb-ico">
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
                    <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
                    <path d="M19 17v4M17 19h4" />
                  </svg>
                </span>
                <div>
                  <h3>Brand Strategy</h3>
                  <p>Crafting unique brand identities to boost market presence and drive growth.</p>
                </div>
              </a>
              <a href="/strategy#digital-strategy" className="sbox" data-reveal="left" style={{ '--d': '240' }}>
                <span className="sb-ico">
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <div>
                  <h3>Digital Strategy</h3>
                  <p>Leveraging digital tools to enhance online presence and drive measurable results.</p>
                </div>
              </a>
            </div>
            <div className="hub-core" data-reveal="zoom">
              <div className="core-cube">
                <div className="cube red big" data-label="K"></div>
              </div>
              <div className="core-ring r1"></div>
              <div className="core-ring r2"></div>
              <div className="core-ring r3"></div>
              <p className="core-label">
                Keyblocks
                <br />
                <b>Growth Brain</b>
              </p>
            </div>
            <div className="hub-col">
              <a href="/strategy#technical-strategy" className="sbox" data-reveal="right">
                <span className="sb-ico">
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
                    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                  </svg>
                </span>
                <div>
                  <h3>Technical Strategy</h3>
                  <p>
                    Identify &amp; optimise technical solutions to drive &amp; support business goals with effective
                    implementation.
                  </p>
                </div>
              </a>
              <a
                href="/strategy#marketing-sales-strategy"
                className="sbox"
                data-reveal="right"
                style={{ '--d': '120' }}
              >
                <span className="sb-ico">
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
                    <path d="m22 7-8.5 8.5-5-5L2 17" />
                    <path d="M16 7h6v6" />
                  </svg>
                </span>
                <div>
                  <h3>Marketing &amp; Sales</h3>
                  <p>
                    Integrating strategies to boost sales &amp; drive revenue through direct &amp; digital platforms.
                  </p>
                </div>
              </a>
              <a href="/strategy#operational-strategy" className="sbox" data-reveal="right" style={{ '--d': '240' }}>
                <span className="sb-ico">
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
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </span>
                <div>
                  <h3>Operational Strategy</h3>
                  <p>
                    Streamlining processes across the business to enhance efficiency and support sustainable growth.
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="impact">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>↗</em> Before vs after
            </span>
            <h2>
              From scattered efforts <span className="hl">to scaling growth.</span>
            </h2>
            <p>What changes when strategy, marketing and technology work as one system.</p>
          </div>
          <div className="ba" id="ba" data-mode="before">
            <div className="ba-chart" data-reveal="left">
              <div className="ba-top">
                <div>
                  <b>Monthly qualified leads</b>
                  <small>Illustrative growth trajectory</small>
                </div>
                <div className="ba-toggle" role="tablist">
                  <button className="on" data-mode="before">
                    Before
                  </button>
                  <button data-mode="after">After Keyblocks</button>
                  <span className="ba-knob"></span>
                </div>
              </div>
              <svg
                className="ba-svg"
                viewBox="0 0 640 320"
                preserveAspectRatio="none"
                aria-label="Before and after growth chart"
              >
                <defs>
                  <linearGradient id="gAfter" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#E31E24" stopOpacity=".32" />
                    <stop offset="1" stopColor="#E31E24" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="gBefore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#121216" stopOpacity=".12" />
                    <stop offset="1" stopColor="#121216" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <g className="ba-grid">
                  <line x1="40" y1="40" x2="630" y2="40" />
                  <line x1="40" y1="110" x2="630" y2="110" />
                  <line x1="40" y1="180" x2="630" y2="180" />
                  <line x1="40" y1="250" x2="630" y2="250" />
                </g>
                <path
                  className="area before"
                  d="M40 238 C90 232 120 246 160 236 S230 228 270 240 S350 236 390 230 S470 244 510 236 S590 232 630 234 L630 290 L40 290 Z"
                  fill="url(#gBefore)"
                />
                <path
                  className="line before"
                  d="M40 238 C90 232 120 246 160 236 S230 228 270 240 S350 236 390 230 S470 244 510 236 S590 232 630 234"
                />
                <path
                  className="area after"
                  d="M40 238 C90 230 120 226 160 214 S230 196 270 180 S350 150 390 132 S470 100 510 84 S590 58 630 44 L630 290 L40 290 Z"
                  fill="url(#gAfter)"
                />
                <path
                  className="line after"
                  d="M40 238 C90 230 120 226 160 214 S230 196 270 180 S350 150 390 132 S470 100 510 84 S590 58 630 44"
                />
                <circle className="dot after" cx="630" cy="44" r="7" />
                <circle className="dot before" cx="630" cy="234" r="6" />
                <g className="ba-x">
                  <text x="40" y="312">
                    M1
                  </text>
                  <text x="188" y="312">
                    M3
                  </text>
                  <text x="336" y="312">
                    M6
                  </text>
                  <text x="484" y="312">
                    M9
                  </text>
                  <text x="612" y="312">
                    M12
                  </text>
                </g>
              </svg>
              <div className="ba-tip after-tip">Leads ↑ compounding</div>
              <div className="ba-tip before-tip">Flat &amp; unpredictable</div>
              <div className="ba-legend">
                <span className="lg-b">Without a growth system</span>
                <span className="lg-a">With Keyblocks</span>
              </div>
            </div>
            <div className="ba-side">
              <div className="ba-card before" data-reveal="right">
                <h4>
                  <span className="x">✕</span> Before
                </h4>
                <ul>
                  <li>Scattered campaigns, no clear strategy</li>
                  <li>Leads lost in calls &amp; spreadsheets</li>
                  <li>Inconsistent brand across channels</li>
                  <li>Budgets spent on guesswork</li>
                </ul>
              </div>
              <div className="ba-card after" data-reveal="right" style={{ '--d': '120' }}>
                <h4>
                  <span className="x">✓</span> After Keyblocks
                </h4>
                <ul>
                  <li>One growth plan across every channel</li>
                  <li>CRM + WhatsApp capture every lead</li>
                  <li>Consistent, memorable brand</li>
                  <li>Data-led budgets &amp; monthly reports</li>
                </ul>
              </div>
              <div className="ba-bars" data-reveal="right" style={{ '--d': '240' }}>
                <div className="bb">
                  <span>Lead flow</span>
                  <i>
                    <b style={{ '--b': '28%', '--a': '88%' }}></b>
                  </i>
                </div>
                <div className="bb">
                  <span>Brand visibility</span>
                  <i>
                    <b style={{ '--b': '35%', '--a': '92%' }}></b>
                  </i>
                </div>
                <div className="bb">
                  <span>Response speed</span>
                  <i>
                    <b style={{ '--b': '30%', '--a': '85%' }}></b>
                  </i>
                </div>
                <div className="bb">
                  <span>Reporting clarity</span>
                  <i>
                    <b style={{ '--b': '20%', '--a': '95%' }}></b>
                  </i>
                </div>
              </div>
            </div>
          </div>
          <p className="ba-note">Illustrative example of a typical engagement — actual results vary by business.</p>
        </div>
      </section>

      <section className="hs" id="services">
        <div className="hs-sticky">
          <div className="container hs-head">
            <div>
              <span className="kicker">
                <em>02</em> What we do
              </span>
              <h2>
                Grow faster with <span className="hl">360° services.</span>
              </h2>
            </div>
            <div className="hs-progress">
              <i></i>
            </div>
          </div>
          <div className="hs-track" id="hsTrack">
            <a href="/services#market-research" className="scard">
              <span className="sc-num">01</span>
              <div className="mini-cube">
                <div className="cube sm red" data-icon="search"></div>
              </div>
              <h3>Market Research &amp; Audits</h3>
              <p>
                We offer Feasibility &amp; Viability Reports, Consumer, Competitor Insights, Surveys — Sales, Marketing,
                Service, Ground "0" Reports.
              </p>
              <span className="sc-go">
                Explore{' '}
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
              </span>
            </a>
            <a href="/services#smm-seo-ppc" className="scard dark">
              <span className="sc-num">02</span>
              <div className="mini-cube">
                <div className="cube sm" data-icon="megaphone"></div>
              </div>
              <h3>SMM, SEO, PPC</h3>
              <p>
                360 degree digital marketing services includes Social Media, Search Engine, GMB &amp; Performance
                Marketing via Meta, Google Ads.
              </p>
              <span className="sc-go">
                Explore{' '}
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
              </span>
            </a>
            <a href="/services#website-crm" className="scard">
              <span className="sc-num">03</span>
              <div className="mini-cube">
                <div className="cube sm black" data-icon="code"></div>
              </div>
              <h3>Website Dev &amp; CRM Integration</h3>
              <p>
                Building creative &amp; high performing websites for your business with Sales &amp; Marketing CRM, Chat,
                IVR, Sales Tools integrations.
              </p>
              <span className="sc-go">
                Explore{' '}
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
              </span>
            </a>
            <a href="/services#branding" className="scard red">
              <span className="sc-num">04</span>
              <div className="mini-cube">
                <div className="cube sm" data-icon="palette"></div>
              </div>
              <h3>Branding &amp; Creative Content</h3>
              <p>
                Logo Designing, Brand Story, Digital, Social, Marketing, Sales Content Development &amp; Interior /
                Outdoor Design Services.
              </p>
              <span className="sc-go">
                Explore{' '}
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
              </span>
            </a>
            <a href="/services#sales-workforce" className="scard">
              <span className="sc-num">05</span>
              <div className="mini-cube">
                <div className="cube sm red" data-icon="users"></div>
              </div>
              <h3>Marketing &amp; Sales Workforce</h3>
              <p>
                Maximize your business revenue through our integrated marketing, sales workforce automation &amp; field
                sales support.
              </p>
              <span className="sc-go">
                Explore{' '}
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
              </span>
            </a>
            <a href="/services#media-pr" className="scard dark">
              <span className="sc-num">06</span>
              <div className="mini-cube">
                <div className="cube sm" data-icon="news"></div>
              </div>
              <h3>Media PR + Investor Relations</h3>
              <p>
                We enable business outreach through public &amp; community PR &amp; media interaction. We also support
                with investor relations &amp; funding.
              </p>
              <span className="sc-go">
                Explore{' '}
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
              </span>
            </a>
            <a href="/services#it-staffing" className="scard">
              <span className="sc-num">07</span>
              <div className="mini-cube">
                <div className="cube sm black" data-icon="layers"></div>
              </div>
              <h3>IT Staffing &amp; Consulting</h3>
              <p>Build high-performing tech teams and get strategic IT consulting for digital transformation.</p>
              <span className="sc-go">
                Explore{' '}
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
              </span>
            </a>
            <a href="/book-appointment?type=audit" className="scard cta-card">
              <h3>Not sure where to start?</h3>
              <p>Get a FREE business audit — we'll recommend the right mix of services.</p>
              <span className="btn btn-white btn-sm">
                Get FREE Audit
                <span className="ic">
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
                </span>
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="sec" id="trending">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>03</em> Trending now
            </span>
            <h2>
              What's working <span className="hl">in 2026.</span>
            </h2>
            <p>The growth plays our clients are winning with right now — and we can launch for you.</p>
          </div>
          <div className="tgrid">
            <article className="tc big tilt" data-reveal style={{ '--d': '0' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">🔥 Hot</span>
                <h3>AI chatbots that sell 24/7</h3>
                <p>WhatsApp, RCS &amp; website bots that answer, qualify and book — while you sleep.</p>
                <div className="chat-demo">
                  <div className="cb in">Hi! Want to book a free consultation? 👋</div>
                  <div className="cb out">Yes, tomorrow evening</div>
                  <div className="cb in">Done ✅ Saturday 6:30 PM confirmed!</div>
                </div>
              </div>
            </article>
            <article className="tc  tilt" data-reveal style={{ '--d': '90' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Search</span>
                <h3>Be found in AI search</h3>
                <p>SEO + GEO for Google, AI Overviews &amp; answer engines.</p>
              </div>
            </article>
            <article className="tc  tilt" data-reveal style={{ '--d': '180' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Video</span>
                <h3>Go viral with short-form</h3>
                <p>Reels &amp; Shorts content engines that build reach.</p>
              </div>
            </article>
            <article className="tc  tilt" data-reveal style={{ '--d': '270' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Ads</span>
                <h3>Performance ads that convert</h3>
                <p>Meta &amp; Google campaigns optimised for leads, not likes.</p>
              </div>
            </article>
            <article className="tc  tilt" data-reveal style={{ '--d': '360' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Automation</span>
                <h3>CRM + WhatsApp automation</h3>
                <p>Every lead captured, followed up and tracked automatically.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec" id="results">
        <div className="container res-grid">
          <div className="globe-box" data-reveal="zoom">
            <canvas id="lightGlobe" aria-label="Interactive data globe"></canvas>
            <span className="hint3" style={{ bottom: '4px' }}>
              Drag to spin
            </span>
          </div>
          <div>
            <div className="sec-head left" data-reveal>
              <span className="kicker">
                <em>04</em> Proven results
              </span>
              <h2>
                Data-driven growth, <span className="hl">real numbers.</span>
              </h2>
            </div>
            <div className="res-stats">
              <div className="rs" data-reveal>
                <b>
                  <span data-count="3400">0</span>+
                </b>
                <p>Increase in admissions</p>
                <small>Kairos · Akshara Vaagdevi</small>
              </div>
              <div className="rs" data-reveal style={{ '--d': '80' }}>
                <b>
                  <span data-count="130">0</span>+
                </b>
                <p>Franchise units expansion</p>
                <small>Udipi's Upahar · MS Kitchens</small>
              </div>
              <div className="rs" data-reveal style={{ '--d': '160' }}>
                <b>
                  <span data-count="79">0</span>+
                </b>
                <p>New product launches</p>
                <small>MS Kitchens · QuikHire</small>
              </div>
              <div className="rs red" data-reveal style={{ '--d': '240' }}>
                <b>
                  ₹<span data-count="11.2">0</span>Cr
                </b>
                <p>Increase in sales revenue</p>
                <small>Manhattan · Dr. Mamatha Clinic</small>
              </div>
              <div className="rs" data-reveal style={{ '--d': '320' }}>
                <b>
                  <span data-count="2.5">0</span>L
                </b>
                <p>Increase in leads</p>
                <small>TMR · Nirvano Physicians</small>
              </div>
              <div className="rs dark" data-reveal style={{ '--d': '400' }}>
                <b>
                  <span data-count="1002">0</span>%
                </b>
                <p>Digital footprint growth</p>
                <small>Omega Hospitals · R.G.R. Siddhanthi</small>
              </div>
            </div>
            <a className="btn btn-dark" href="/results" style={{ marginTop: '28px' }} data-reveal>
              See all results
              <span className="ic">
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
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="sec alt" id="process">
        <div className="container proc">
          <div className="proc-media">
            <div className="pm-frame">
              <img
                className="pm on"
                data-step="1"
                src={'https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
              <img
                className="pm"
                data-step="2"
                src={'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
              <img
                className="pm"
                data-step="3"
                src={'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
              <img
                className="pm"
                data-step="4"
                src={'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
              <img
                className="pm"
                data-step="5"
                src={'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
              <div className="pm-shade"></div>
              <div className="pm-badge">
                <span>Step</span>
                <b id="procNum">01</b>
                <small>of 05</small>
              </div>
              <div className="pm-ring">
                <svg viewBox="0 0 36 36">
                  <circle cx="18" cy="18" r="15.9" />
                  <circle className="v" id="procRing" cx="18" cy="18" r="15.9" />
                </svg>
              </div>
            </div>
          </div>
          <div>
            <div className="sec-head left" data-reveal>
              <span className="kicker">
                <em>05</em> How it works
              </span>
              <h2>
                Stack growth, <span className="hl">block by block.</span>
              </h2>
            </div>
            <div className="steps">
              <div className="step" data-step="1">
                <span className="st-n">01</span>
                <div>
                  <h3>Free business audit</h3>
                  <p>We review your digital presence, SEO, social, reputation and sales funnel — at no cost.</p>
                </div>
              </div>
              <div className="step" data-step="2">
                <span className="st-n">02</span>
                <div>
                  <h3>Tailor-made growth plan</h3>
                  <p>Clear goals, priorities, budgets and channels designed around your business.</p>
                </div>
              </div>
              <div className="step" data-step="3">
                <span className="st-n">03</span>
                <div>
                  <h3>Execute with one team</h3>
                  <p>Strategy, creative, media and tech specialists deliver the agreed scope.</p>
                </div>
              </div>
              <div className="step" data-step="4">
                <span className="st-n">04</span>
                <div>
                  <h3>Monitor &amp; report</h3>
                  <p>Transparent reporting against agreed measures — wins and lessons alike.</p>
                </div>
              </div>
              <div className="step" data-step="5">
                <span className="st-n">05</span>
                <div>
                  <h3>Scale &amp; grow</h3>
                  <p>Double down on what works and keep your growth compounding.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="clients">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>06</em> Client love
            </span>
            <h2>
              Trusted by <span className="hl">growing brands.</span>
            </h2>
          </div>
          <div className="tst">
            <div className="tst-main" data-reveal="left">
              <span className="tst-q">“</span>
              <div className="tst-slides">
                <figure className="tsl on">
                  <blockquote>
                    The team at Keyblocks took the time to truly understand our unique challenges and delivered
                    customized solutions that addressed our specific needs. Their strategic insights have positioned us
                    for long-term success in a competitive market.
                  </blockquote>
                  <figcaption>
                    <span>UU</span>
                    <div>
                      <b>Udupi Upahar</b>
                      <small>Food &amp; franchise</small>
                    </div>
                  </figcaption>
                </figure>
                <figure className="tsl">
                  <blockquote>
                    Partnering with Keyblocks Strategy has been a great experience. They took the time to get to know
                    our brand and have consistently delivered content that aligns with our vision — always responsive,
                    making it a hassle-free process.
                  </blockquote>
                  <figcaption>
                    <span>OH</span>
                    <div>
                      <b>Omega Hospitals</b>
                      <small>Healthcare</small>
                    </div>
                  </figcaption>
                </figure>
                <figure className="tsl">
                  <blockquote>
                    As a fast-growing startup, we needed strategic direction to take us to the next level. Our dedicated
                    Keyblocks team delivered beyond our expectations. I highly recommend Keyblocks to any company
                    looking to gain a competitive edge.
                  </blockquote>
                  <figcaption>
                    <span>QH</span>
                    <div>
                      <b>Quikhire.ai</b>
                      <small>HR tech start-up</small>
                    </div>
                  </figcaption>
                </figure>
              </div>
              <div className="tst-nav">
                <button className="on" aria-label="Testimonial 1">
                  <i></i>
                </button>
                <button aria-label="Testimonial 2">
                  <i></i>
                </button>
                <button aria-label="Testimonial 3">
                  <i></i>
                </button>
                <span className="stars">
                  <svg className="i" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                  <svg className="i" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                  <svg className="i" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                  <svg className="i" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                  <svg className="i" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                </span>
              </div>
            </div>
            <div className="tst-side">
              <div className="tst-photo" data-reveal="right">
                <img
                  src={'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=75&auto=format&fit=crop'}
                  alt="Team collaborating in an office"
                  loading="lazy"
                />
                <div className="tst-ov">
                  <b>
                    <span data-count="80">0</span>+
                  </b>
                  <small>Active clients across India, USA, UAE &amp; Singapore</small>
                </div>
              </div>
              <div className="tst-stats">
                <div className="ts red" data-reveal="right" style={{ '--d': '100' }}>
                  <b>
                    <span data-count="3400">0</span>+
                  </b>
                  <small>Increase in admissions</small>
                </div>
                <div className="ts dark" data-reveal="right" style={{ '--d': '200' }}>
                  <b>
                    ₹<span data-count="11.2">0</span>Cr
                  </b>
                  <small>Sales revenue growth</small>
                </div>
              </div>
            </div>
          </div>
          <div className="logo-row" data-reveal>
            <span>Udupi Upahar</span>
            <span>Omega Hospitals</span>
            <span>Quikhire.ai</span>
            <span>Kairos</span>
            <span>MS Kitchens</span>
            <span>TMR</span>
            <span>R.G.R. Siddhanthi</span>
          </div>
        </div>
      </section>

      <section className="sec" id="cta" style={{ paddingTop: '20px' }}>
        <div className="container">
          <div className="cta3 spot" data-reveal="zoom">
            <canvas id="ctaWaves" aria-hidden="true"></canvas>
            <div className="cta-cubes" aria-hidden="true">
              <div className="cube sm red f1"></div>
              <div className="cube sm black f2"></div>
              <div className="cube sm f3"></div>
              <div className="cube sm red f4"></div>
            </div>
            <span className="kicker light">
              <em>07</em> Ready to grow?
            </span>
            <h2>
              Ready to <span className="hl">boost your brand?</span>
            </h2>
            <p>Book a free, no-obligation strategy session. We'll show you exactly what we'd do in your shoes.</p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <a className="btn btn-red" href="/book-appointment">
                Book a growth session
                <span className="ic">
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
                </span>
              </a>
              <a className="btn btn-white" href="tel:+919154160948">
                Call +91 91541 60948
                <span className="ic">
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
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
      <div className="cursor-dot" aria-hidden="true"></div>
      <div className="cursor-ring" aria-hidden="true"></div>
    </>
  );
}
