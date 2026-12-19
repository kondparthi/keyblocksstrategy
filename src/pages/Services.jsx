// Services page — converted from the static build. Edit content directly in this JSX.
export default function Services() {
  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 2, 0, "red", "DATA"], [0, 1, 0, "white", "ADS"], [1, 1, 0, "black", "WEB"], [0, 1, 1, "white", ""], [0, 0, 0, "white", ""], [1, 0, 0, "white", "BRAND"], [2, 0, 0, "red", "PR"], [0, 0, 1, "white", ""], [1, 0, 1, "black", "CRM"], [0, 0, 2, "white", "IT"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>Services</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> What we do · 360° services
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>When marketing</span>
              </span>
              <span className="ln">
                <span data-split>isn't working, we</span>{' '}
                <span className="rot">
                  <b>fix it.</b>
                  <b>scale it.</b>
                  <b>rebuild it.</b>
                  <b>grow it.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              Market research, SMM/SEO/PPC, websites &amp; CRM, branding, sales workforce, media PR and IT staffing —{' '}
              <b>seven services, one dedicated team</b>.
            </p>
            <div className="btn-group" data-reveal style={{ '--d': '500' }}>
              <a className="btn btn-red" href="/book-appointment">
                Discuss requirements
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
              <a className="btn btn-light" href="#svc-list">
                All services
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
                <b></b>
                <b data-count="7">0</b>
                <b></b>
                <small>Core services</small>
              </div>
              <div>
                <b></b>
                <b data-count="360">0</b>
                <b>°</b>
                <small>Digital marketing</small>
              </div>
              <div>
                <b></b>
                <b data-count="80">0</b>
                <b>+</b>
                <small>Active clients</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D blocks">
            <div className="stage" id="heroStage" style={{ '--cx': '-1.5', '--cy': '0.5', '--cz': '-1.0' }}>
              <div
                className="cube red"
                style={{ '--x': '0', '--y': '2', '--z': '0', '--i': '0' }}
                data-label="DATA"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '0', '--i': '1' }} data-label="ADS"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '1', '--z': '0', '--i': '2' }}
                data-label="WEB"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '1', '--i': '3' }} data-label=""></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '4' }} data-label=""></div>
              <div className="cube" style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '5' }} data-label="BRAND"></div>
              <div
                className="cube red"
                style={{ '--x': '2', '--y': '0', '--z': '0', '--i': '6' }}
                data-label="PR"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '1', '--i': '7' }} data-label=""></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '0', '--z': '1', '--i': '8' }}
                data-label="CRM"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '2', '--i': '9' }} data-label="IT"></div>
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
                  <path d="m3 11 18-5v12L3 14v-3z" />
                  <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                </svg>
              </span>
              <div>
                <b>SMM · SEO · PPC</b>
                <small>Meta &amp; Google Ads</small>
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
                  <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                </svg>
              </span>
              <div>
                <b>Websites &amp; CRM</b>
                <small>Chat · IVR · Tools</small>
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
                  <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                  <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                </svg>
              </span>
              <div>
                <b>Media PR</b>
                <small>Investor relations</small>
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
              <span className="hc red">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc dark">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc red">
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
              </span>
              <span className="hc dark">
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
                  <b>Website Development &amp; CRM</b>
                  <small>Sites · CRM · Integrations</small>
                </span>
              </span>
              <span className="hc red">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc dark">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc red">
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
              </span>
              <span className="hc dark">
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
                  <b>Website Development &amp; CRM</b>
                  <small>Sites · CRM · Integrations</small>
                </span>
              </span>
            </div>
          </div>
          <div className="cv-row rev">
            <div className="cv-track">
              <span className="hc dark">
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
                  <b>Website Development &amp; CRM</b>
                  <small>Sites · CRM · Integrations</small>
                </span>
              </span>
              <span className="hc red">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc dark">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc red">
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
              </span>
              <span className="hc dark">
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
                  <b>Website Development &amp; CRM</b>
                  <small>Sites · CRM · Integrations</small>
                </span>
              </span>
              <span className="hc red">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc dark">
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
              </span>
              <span className="hc ">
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
              </span>
              <span className="hc red">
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
              </span>
            </div>
          </div>
        </div>
      </div>
      <section className="sec" id="svc-list" style={{ paddingTop: '60px' }}>
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>★</em> What we do
            </span>
            <h2>
              Seven services, <span className="hl">one dedicated team.</span>
            </h2>
            <p>
              A comprehensive suite of services rooted in market understanding, cutting-edge technology and measurable
              results.
            </p>
          </div>
          <div className="chip-nav" data-reveal style={{ marginBottom: '20px' }}>
            <a href="#market-research">Research &amp; Audits</a>
            <a href="#smm-seo-ppc">SMM, SEO, PPC</a>
            <a href="#website-crm">Website &amp; CRM</a>
            <a href="#branding">Branding</a>
            <a href="#sales-workforce">Sales Workforce</a>
            <a href="#media-pr">Media PR</a>
            <a href="#it-staffing">IT Staffing</a>
          </div>
          <div className="srow" id="market-research">
            <div className="s-photo tilt" data-reveal="left">
              <div className="ph">
                <img
                  src={'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&q=75&auto=format&fit=crop'}
                  alt={'Market Research & Audits'}
                  loading="lazy"
                />
              </div>
              <span className="snum">01</span>
              <span className="badge3 bg1">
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
                    <circle cx="11" cy="11" r="8" />
                    <path d="m21 21-4.3-4.3" />
                  </svg>
                </span>
                Consumer insights
              </span>
              <span className="badge3 bg2">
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
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <path d="M14 2v6h6M9 15l2 2 4-4" />
                  </svg>
                </span>
                Ground "0" reports
              </span>
            </div>
            <div data-reveal="right">
              <span className="kicker">
                <em>01</em> Market Research &amp; Audits
              </span>
              <h2>
                Decisions backed by real <span className="hl">market insight</span>
              </h2>
              <p className="lead">
                We offer Feasibility &amp; Viability Reports, Consumer, Competitor Insights, Surveys — Sales, Marketing,
                Service, Ground "0" Reports.
              </p>
              <div className="s-tags">
                <span>Feasibility &amp; viability</span>
                <span>Competitor insights</span>
                <span>Consumer surveys</span>
                <span>Sales &amp; service audits</span>
              </div>
              <ul className="ticks">
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Market sizing &amp; demand
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Competitor benchmarking
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Customer research
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Actionable audit report
                </li>
              </ul>
              <a className="btn btn-dark" href="/book-appointment?type=audit">
                Request sample audit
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
          <div className="srow" id="smm-seo-ppc">
            <div className="s-photo tilt" data-reveal="right">
              <div className="ph">
                <img
                  src={'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=75&auto=format&fit=crop'}
                  alt="SMM, SEO, PPC"
                  loading="lazy"
                />
              </div>
              <span className="snum">02</span>
              <span className="badge3 bg1">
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
                Rank higher
              </span>
              <span className="badge3 bg2">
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
                    <path d="m3 11 18-5v12L3 14v-3z" />
                    <path d="M11.6 16.8a3 3 0 1 1-5.8-1.6" />
                  </svg>
                </span>
                Meta + Google Ads
              </span>
            </div>
            <div data-reveal="left">
              <span className="kicker">
                <em>02</em> SMM, SEO, PPC
              </span>
              <h2>
                Be found, be followed, <span className="hl">be chosen</span>
              </h2>
              <p className="lead">
                360 degree digital marketing services includes Social Media, Search Engine, GMB &amp; Performance
                Marketing via Meta, Google Ads.
              </p>
              <div className="s-tags">
                <span>Social media</span>
                <span>SEO</span>
                <span>Google Business Profile</span>
                <span>Meta Ads</span>
                <span>Google Ads</span>
                <span>ORM</span>
              </div>
              <ul className="ticks">
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Content &amp; reels calendar
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Local &amp; technical SEO
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Lead-focused ad campaigns
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Monthly performance reports
                </li>
              </ul>
              <a className="btn btn-dark" href="/book-appointment">
                Get a proposal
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
          <div className="srow" id="website-crm">
            <div className="s-photo tilt" data-reveal="left">
              <div className="ph">
                <img
                  src={'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=75&auto=format&fit=crop'}
                  alt={'Website Dev & CRM Integration'}
                  loading="lazy"
                />
              </div>
              <span className="snum">03</span>
              <span className="badge3 bg1">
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
                    <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
                  </svg>
                </span>
                Fast &amp; SEO-ready
              </span>
              <span className="badge3 bg2">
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
                    <path d="m12 2 10 5-10 5L2 7z" />
                    <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                CRM · Chat · IVR
              </span>
            </div>
            <div data-reveal="right">
              <span className="kicker">
                <em>03</em> Website Dev &amp; CRM Integration
              </span>
              <h2>
                Your digital storefront, connected <span className="hl">to sales</span>
              </h2>
              <p className="lead">
                Building creative &amp; high performing websites for your business with Sales &amp; Marketing CRM, Chat,
                IVR, Sales Tools integrations.
              </p>
              <div className="s-tags">
                <span>Corporate websites</span>
                <span>Landing pages</span>
                <span>E-commerce</span>
                <span>CRM integration</span>
                <span>Chat &amp; IVR</span>
                <span>Custom apps</span>
              </div>
              <ul className="ticks">
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Mobile-first, fast websites
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Leads synced to CRM
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  WhatsApp &amp; chat integration
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  AI chatbots &amp; automation
                </li>
              </ul>
              <a className="btn btn-dark" href="/book-appointment">
                Start a project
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
          <div className="srow" id="branding">
            <div className="s-photo tilt" data-reveal="right">
              <div className="ph">
                <img
                  src={'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=1200&q=75&auto=format&fit=crop'}
                  alt={'Branding & Creative Content'}
                  loading="lazy"
                />
              </div>
              <span className="snum">04</span>
              <span className="badge3 bg1">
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
                    <circle cx="13.5" cy="6.5" r="1" />
                    <circle cx="17.5" cy="10.5" r="1" />
                    <circle cx="8.5" cy="7.5" r="1" />
                    <circle cx="6.5" cy="12.5" r="1" />
                    <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z" />
                  </svg>
                </span>
                Logo &amp; identity
              </span>
              <span className="badge3 bg2">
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
                    <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
                    <path d="M19 17v4M17 19h4" />
                  </svg>
                </span>
                Brand story
              </span>
            </div>
            <div data-reveal="left">
              <span className="kicker">
                <em>04</em> Branding &amp; Creative Content
              </span>
              <h2>
                Brands that resonate with <span className="hl">your audience</span>
              </h2>
              <p className="lead">
                Logo Designing, Brand Story, Digital, Social, Marketing, Sales Content Development &amp; Interior /
                Outdoor Design Services.
              </p>
              <div className="s-tags">
                <span>Logo design</span>
                <span>Brand story</span>
                <span>Social content</span>
                <span>Sales collateral</span>
                <span>Interior &amp; outdoor</span>
              </div>
              <ul className="ticks">
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Brand identity &amp; guidelines
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Creative for every channel
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Hoardings &amp; signage design
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Brochures &amp; sales kits
                </li>
              </ul>
              <a className="btn btn-dark" href="/book-appointment">
                Build your brand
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
          <div className="srow" id="sales-workforce">
            <div className="s-photo tilt" data-reveal="left">
              <div className="ph">
                <img
                  src={'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=75&auto=format&fit=crop'}
                  alt={'Marketing & Sales Workforce'}
                  loading="lazy"
                />
              </div>
              <span className="snum">05</span>
              <span className="badge3 bg1">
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                Field sales support
              </span>
              <span className="badge3 bg2">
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
                    <path d="M3 3v18h18" />
                    <path d="M18 17V9M13 17V5M8 17v-3" />
                  </svg>
                </span>
                Sales automation
              </span>
            </div>
            <div data-reveal="right">
              <span className="kicker">
                <em>05</em> Marketing &amp; Sales Workforce
              </span>
              <h2>
                The people and tools to close <span className="hl">more deals</span>
              </h2>
              <p className="lead">
                Maximize your business revenue through our integrated marketing, sales workforce automation &amp; field
                sales support.
              </p>
              <div className="s-tags">
                <span>Sales automation</span>
                <span>Field sales teams</span>
                <span>Tele-calling</span>
                <span>Lead management</span>
                <span>Training</span>
              </div>
              <ul className="ticks">
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Trained sales executives
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Lead follow-up workflows
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Performance dashboards
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Process &amp; script design
                </li>
              </ul>
              <a className="btn btn-dark" href="/book-appointment">
                Scale your sales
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
          <div className="srow" id="media-pr">
            <div className="s-photo tilt" data-reveal="right">
              <div className="ph">
                <img
                  src={'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&q=75&auto=format&fit=crop'}
                  alt="Media PR + Investor Relations"
                  loading="lazy"
                />
              </div>
              <span className="snum">06</span>
              <span className="badge3 bg1">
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                Media coverage
              </span>
              <span className="badge3 bg2">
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
                    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                    <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
                  </svg>
                </span>
                Investor relations
              </span>
            </div>
            <div data-reveal="left">
              <span className="kicker">
                <em>06</em> Media PR + Investor Relations
              </span>
              <h2>
                Reach new audiences and <span className="hl">secure funding</span>
              </h2>
              <p className="lead">
                We enable business outreach through public &amp; community PR &amp; media interaction. We also support
                with investor relations &amp; funding.
              </p>
              <div className="s-tags">
                <span>Media outreach</span>
                <span>Community PR</span>
                <span>Press releases</span>
                <span>Investor decks</span>
                <span>Funding support</span>
              </div>
              <ul className="ticks">
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Story &amp; media angles
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Press &amp; interview support
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Investor pitch materials
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Partnership outreach
                </li>
              </ul>
              <a className="btn btn-dark" href="/contact">
                Talk PR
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
          <div className="srow" id="it-staffing">
            <div className="s-photo tilt" data-reveal="left">
              <div className="ph">
                <img
                  src={'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=75&auto=format&fit=crop'}
                  alt={'IT Staffing & Consulting'}
                  loading="lazy"
                />
              </div>
              <span className="snum">07</span>
              <span className="badge3 bg1">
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
                    <path d="m12 2 10 5-10 5L2 7z" />
                    <path d="m2 17 10 5 10-5M2 12l10 5 10-5" />
                  </svg>
                </span>
                Dedicated teams
              </span>
              <span className="badge3 bg2">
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
                    <path d="m16 18 6-6-6-6M8 6l-6 6 6 6" />
                  </svg>
                </span>
                IT consulting
              </span>
            </div>
            <div data-reveal="right">
              <span className="kicker">
                <em>07</em> IT Staffing &amp; Consulting
              </span>
              <h2>
                High-performing tech teams, <span className="hl">on demand</span>
              </h2>
              <p className="lead">
                Build high-performing tech teams and get strategic IT consulting for digital transformation.
              </p>
              <div className="s-tags">
                <span>Contract staffing</span>
                <span>Dedicated teams</span>
                <span>IT consulting</span>
                <span>Digital transformation</span>
              </div>
              <ul className="ticks">
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  React, Python, Java &amp; more
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Flexible engagement models
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Vetted developers
                </li>
                <li>
                  <span className="chk">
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
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  </span>
                  Delivery oversight
                </li>
              </ul>
              <a className="btn btn-dark" href="/book-appointment">
                Hire a team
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
        </div>
      </section>
      <section className="sec alt">
        <div className="container">
          <div
            className="pill-cloud-wrap"
            data-reveal="zoom"
            style={{ background: '#fff', border: '1px solid var(--line)' }}
          >
            <span className="bg-word">RESULTS</span>
            <span className="kicker">
              <em>↗</em> What we report on
            </span>
            <h2 style={{ margin: '16px auto 12px', maxWidth: '640px' }}>
              Clear numbers, <span className="hl">clearly explained.</span>
            </h2>
            <p className="lead" style={{ margin: '0 auto 34px' }}>
              Every programme has agreed measures and regular reporting, so you can see what's working and why.
            </p>
            <div className="pill-cloud">
              <span style={{ '--r': '-3deg' }}>
                <i className="bg-rose">01</i>Search visibility
              </span>
              <span style={{ '--r': '2deg' }}>
                <i className="bg-mint">02</i>Website traffic
              </span>
              <span style={{ '--r': '-2deg' }}>
                <i className="bg-lav">03</i>Enquiries
              </span>
              <span style={{ '--r': '3deg' }}>
                <i className="bg-butter">04</i>Cost per lead
              </span>
              <span style={{ '--r': '-1deg' }}>
                <i className="bg-rose">05</i>Return on ad spend
              </span>
              <span style={{ '--r': '2deg' }}>
                <i className="bg-sky">06</i>Conversion rate
              </span>
              <span style={{ '--r': '-3deg' }}>
                <i className="bg-peach">07</i>Engagement
              </span>
              <span style={{ '--r': '2deg' }}>
                <i className="bg-mint">08</i>Reputation &amp; reviews
              </span>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>↻</em> Delivery model
            </span>
            <h2>
              How we <span className="hl">work with you.</span>
            </h2>
          </div>
          <div className="g3x">
            <div className="tb tilt" data-reveal>
              <span className="tb-ico">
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <h3>One dedicated team</h3>
              <p>A single account manager coordinates specialists across strategy, creative, media and tech.</p>
            </div>
            <div className="tb dark tilt" data-reveal style={{ '--d': '100' }}>
              <span className="tb-ico">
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
              <h3>Clear scope in writing</h3>
              <p>Every engagement starts with agreed deliverables, timelines and responsibilities.</p>
            </div>
            <div className="tb red tilt" data-reveal style={{ '--d': '200' }}>
              <span className="tb-ico">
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
                  <path d="M3 3v18h18" />
                  <path d="M18 17V9M13 17V5M8 17v-3" />
                </svg>
              </span>
              <h3>Honest reporting</h3>
              <p>We agree measures at the start and report transparently — wins and lessons alike.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="container faq-grid">
          <div data-reveal="left">
            <span className="kicker">
              <em>?</em> FAQ
            </span>
            <h2>
              Service <span className="hl">questions.</span>
            </h2>
            <div className="ask-box">
              <h4>Need a custom package?</h4>
              <a className="btn btn-dark btn-sm" href="/contact">
                Speak to our team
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
          <div data-reveal="right">
            <div className="acc-item open">
              <button className="acc-btn" aria-expanded="true">
                Which digital channels do you manage?
                <span className="pm">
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
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <div className="acc-panel">
                <div>
                  <p>
                    SEO and content, Google Business Profile, paid search, Meta and Google performance campaigns, social
                    media channels and online reputation — planned as one programme.
                  </p>
                </div>
              </div>
            </div>
            <div className="acc-item">
              <button className="acc-btn" aria-expanded="false">
                How soon will we see results?
                <span className="pm">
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
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <div className="acc-panel">
                <div>
                  <p>
                    Paid campaigns can generate enquiries within days of launch. SEO and brand building compound over
                    months. We set realistic milestones in your growth plan.
                  </p>
                </div>
              </div>
            </div>
            <div className="acc-item">
              <button className="acc-btn" aria-expanded="false">
                How are budgets agreed?
                <span className="pm">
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
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <div className="acc-panel">
                <div>
                  <p>
                    We recommend budgets based on your goals and market, agree them in writing, and never commit spend
                    on your behalf without approval.
                  </p>
                </div>
              </div>
            </div>
            <div className="acc-item">
              <button className="acc-btn" aria-expanded="false">
                Can you build and integrate our CRM?
                <span className="pm">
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
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </button>
              <div className="acc-panel">
                <div>
                  <p>
                    Yes — we build websites and integrate sales &amp; marketing CRM, chat, IVR, WhatsApp and other sales
                    tools so every lead is captured and followed up.
                  </p>
                </div>
              </div>
            </div>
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
              <em>★</em> Ready to grow?
            </span>
            <h2>
              Comprehensive solutions for <span className="hl">your strategic needs.</span>
            </h2>
            <p>
              From market analysis to operational efficiency — tell us your goals and we'll suggest where to focus
              first.
            </p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <a className="btn btn-red" href="/book-appointment">
                Discuss your requirements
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
