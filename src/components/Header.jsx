// Site header: preloader, progress bar, header with mega menus, mobile menu.
export default function Header() {
  return (
    <>
      <div className="preloader">
        <img src="/assets/img/keyblocks-logo.webp" alt="Keyblocks" />
      </div>
      <div className="scroll-progress"></div>
      <div className="cursor-glow"></div>
      <header className="site-header">
        <div className="mainbar">
          <div className="container nav-wrap">
            <a className="logo" href="/" aria-label="Keyblocks Strategy Consulting home">
              <img src="/assets/img/keyblocks-logo.webp" alt="Keyblocks Strategy Consulting" width="190" height="44" />
            </a>
            <nav aria-label="Main">
              <ul className="nav">
                <li>
                  <a className="nl" href="/strategy">
                    Strategy
                    <span className="chev">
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
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                  <div className="mm">
                    <div className="mm-inner">
                      <div className="mm-intro">
                        <span className="mm-kick">Strategy consulting</span>
                        <h4>Strategy that thinks ahead.</h4>
                        <p>Six strategy practices wired into one growth plan for SMBs &amp; start-ups.</p>
                        <a className="btn btn-dark btn-sm" href="/book-appointment?type=audit">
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
                        </a>
                      </div>
                      <div className="mm-list">
                        <a
                          className="mm-item"
                          href="/strategy#business-strategy"
                          style={{ '--i': '0' }}
                          data-title="Business Strategy"
                          data-desc="Tailored strategic solutions to drive sustainable growth, competitiveness, with long-term success."
                        >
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
                              <rect x="2" y="7" width="20" height="14" rx="2" />
                              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Business Strategy</strong>
                            <small>Growth plans built for long-term success</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/strategy#brand-strategy"
                          style={{ '--i': '1' }}
                          data-title="Brand Strategy"
                          data-desc="Crafting unique brand identities to boost market presence and drive growth."
                        >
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
                          <span className="mm-txt">
                            <strong>Brand Strategy</strong>
                            <small>Identities that boost market presence</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/strategy#digital-strategy"
                          style={{ '--i': '2' }}
                          data-title="Digital Strategy"
                          data-desc="Leveraging digital tools to enhance online presence and drive measurable results."
                        >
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
                              <circle cx="12" cy="12" r="10" />
                              <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Digital Strategy</strong>
                            <small>Digital tools for measurable results</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/strategy#technical-strategy"
                          style={{ '--i': '3' }}
                          data-title="Technical Strategy"
                          data-desc={
                            'Identify & optimize technical solutions to drive & support business goals with effective implementation.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>Technical Strategy</strong>
                            <small>Technology aligned to business goals</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/strategy#marketing-sales-strategy"
                          style={{ '--i': '4' }}
                          data-title={'Marketing & Sales'}
                          data-desc={
                            'Integrating strategies to boost sales & drive revenue through direct & digital platforms.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>Marketing &amp; Sales</strong>
                            <small>Direct and digital revenue growth</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/strategy#operational-strategy"
                          style={{ '--i': '5' }}
                          data-title="Operational Strategy"
                          data-desc="Streamlining processes across the business to enhance efficiency and support sustainable growth."
                        >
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
                              <circle cx="12" cy="12" r="3" />
                              <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Operational Strategy</strong>
                            <small>Streamlined, efficient processes</small>
                          </span>
                          <span className="mm-arr">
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
                      <a className="mm-pv" href="/strategy#business-strategy">
                        <span className="pv-tag">Featured</span>
                        <span className="pv-orb"></span>
                        <span className="pv-ico">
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
                        <span className="pv-title">Business Strategy</span>
                        <span className="pv-desc">
                          Tailored strategic solutions to drive sustainable growth, competitiveness, with long-term
                          success.
                        </span>
                        <span className="pv-go">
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
                    </div>
                  </div>
                </li>
                <li>
                  <a className="nl" href="/services">
                    Services
                    <span className="chev">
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
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                  <div className="mm">
                    <div className="mm-inner">
                      <div className="mm-intro">
                        <span className="mm-kick">What we do</span>
                        <h4>360° growth services.</h4>
                        <p>Research, marketing, branding, tech and PR — delivered by one dedicated team.</p>
                        <a className="btn btn-dark btn-sm" href="/services">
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
                        <div className="mm-chips">
                          <span className="mm-chips-l">Highlights</span>
                          <a href="/services#smm-seo-ppc">Digital Marketing</a>
                          <a href="/services#branding">Brand Designing</a>
                          <a href="/services#market-research">Audit Reports</a>
                          <a href="/services#smm-seo-ppc">Social Media Marketing</a>
                          <a href="/services#branding">Outdoor Marketing</a>
                          <a href="/services#website-crm">AI Apps Development</a>
                        </div>
                      </div>
                      <div className="mm-list">
                        <a
                          className="mm-item"
                          href="/services#market-research"
                          style={{ '--i': '0' }}
                          data-title={'Market Research & Audits'}
                          data-desc={
                            'Feasibility & Viability Reports, Consumer, Competitor Insights, Surveys — Sales, Marketing, Service, Ground "0" Reports.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>Market Research &amp; Audits</strong>
                            <small>Feasibility, viability and consumer insights</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/services#smm-seo-ppc"
                          style={{ '--i': '1' }}
                          data-title="SMM, SEO, PPC"
                          data-desc={
                            '360 degree digital marketing — Social Media, Search Engine, GMB & Performance Marketing via Meta, Google Ads.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>SMM, SEO, PPC</strong>
                            <small>360° digital marketing on Meta &amp; Google</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/services#website-crm"
                          style={{ '--i': '2' }}
                          data-title={'Website Dev & CRM Integration'}
                          data-desc={
                            'Creative & high performing websites with Sales & Marketing CRM, Chat, IVR and Sales Tools integrations.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>Website Dev &amp; CRM Integration</strong>
                            <small>High-performing sites with CRM, chat &amp; IVR</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/services#branding"
                          style={{ '--i': '3' }}
                          data-title={'Branding & Creative Content'}
                          data-desc={
                            'Logo Designing, Brand Story, Digital, Social, Marketing, Sales Content & Interior / Outdoor Design Services.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>Branding &amp; Creative Content</strong>
                            <small>Logos, brand story and design</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/services#sales-workforce"
                          style={{ '--i': '4' }}
                          data-title={'Marketing & Sales Workforce'}
                          data-desc={
                            'Maximize revenue through integrated marketing, sales workforce automation & field sales support.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>Marketing &amp; Sales Workforce</strong>
                            <small>Automation and field sales support</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/services#media-pr"
                          style={{ '--i': '5' }}
                          data-title="Media PR + Investor Relations"
                          data-desc={
                            'Business outreach through public & community PR and media interaction, plus investor relations & funding.'
                          }
                        >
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
                          <span className="mm-txt">
                            <strong>Media PR + Investor Relations</strong>
                            <small>PR outreach and funding support</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/services#it-staffing"
                          style={{ '--i': '6' }}
                          data-title={'IT Staffing & Consulting'}
                          data-desc="Build high-performing tech teams and get strategic IT consulting for digital transformation."
                        >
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
                          <span className="mm-txt">
                            <strong>IT Staffing &amp; Consulting</strong>
                            <small>Tech teams and IT consulting</small>
                          </span>
                          <span className="mm-arr">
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
                      <a className="mm-pv" href="/services#market-research">
                        <span className="pv-tag">Featured</span>
                        <span className="pv-orb"></span>
                        <span className="pv-ico">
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
                        <span className="pv-title">Market Research &amp; Audits</span>
                        <span className="pv-desc">
                          Feasibility &amp; Viability Reports, Consumer, Competitor Insights, Surveys — Sales,
                          Marketing, Service, Ground "0" Reports.
                        </span>
                        <span className="pv-go">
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
                    </div>
                  </div>
                </li>
                <li>
                  <a className="nl" href="/products">
                    Products
                    <span className="chev">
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
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                  <div className="mm">
                    <div className="mm-inner">
                      <div className="mm-intro">
                        <span className="mm-kick">Communication platforms</span>
                        <h4>Every channel, one platform.</h4>
                        <p>SMS, RCS, WhatsApp, Voice, Email and AI chat for your customer journey.</p>
                        <a className="btn btn-dark btn-sm" href="/book-appointment?type=demo">
                          Request a demo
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
                      <div className="mm-list">
                        <a
                          className="mm-item"
                          href="/products#messaging"
                          style={{ '--i': '0' }}
                          data-title="Messaging"
                          data-desc="Deliver transactional, OTP and promotional messages securely and timely to the consumer."
                        >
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
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Messaging</strong>
                            <small>Transactional, OTP &amp; promotional SMS</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/products#rcs"
                          style={{ '--i': '1' }}
                          data-title="RCS"
                          data-desc="Dynamic, branded rich messaging that drives up to 80% more engagement."
                        >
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
                          <span className="mm-txt">
                            <strong>RCS</strong>
                            <small>Rich, interactive branded messages</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/products#whatsapp"
                          style={{ '--i': '2' }}
                          data-title="WhatsApp Business API"
                          data-desc="Reach more than 2 billion users with fast, reliable, encrypted and AI/ML-enabled WhatsApp Business API."
                        >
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
                              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                              <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>WhatsApp Business API</strong>
                            <small>Reach 2B+ users, AI-ready</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/products#voice"
                          style={{ '--i': '3' }}
                          data-title="Voice"
                          data-desc="A scalable voice experience — IVR, call routing and voice campaigns — for your consumers."
                        >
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
                              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                              <path d="M14.05 2a9 9 0 0 1 8 7.94M14.05 6A5 5 0 0 1 18 10" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Voice</strong>
                            <small>Scalable IVR &amp; voice campaigns</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/products#email"
                          style={{ '--i': '4' }}
                          data-title="Email"
                          data-desc="Power up campaigns with the most cost-effective, high-ROI email solutions."
                        >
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
                              <rect x="2" y="4" width="20" height="16" rx="2" />
                              <path d="m22 7-10 6L2 7" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Email</strong>
                            <small>High-ROI email campaigns</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/products#chatbot"
                          style={{ '--i': '5' }}
                          data-title="ChatBot"
                          data-desc="A personalised conversational AI bot that automates your offering and improves the customer journey."
                        >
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
                          <span className="mm-txt">
                            <strong>ChatBot</strong>
                            <small>Conversational AI for your journey</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/products#smsc"
                          style={{ '--i': '6' }}
                          data-title="SMSC"
                          data-desc="Stable and efficient message delivery with a high-performance system."
                        >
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
                              <rect x="2" y="2" width="20" height="8" rx="2" />
                              <rect x="2" y="14" width="20" height="8" rx="2" />
                              <path d="M6 6h.01M6 18h.01" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>SMSC</strong>
                            <small>Stable high-performance SMS delivery</small>
                          </span>
                          <span className="mm-arr">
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
                      <a className="mm-pv" href="/products#messaging">
                        <span className="pv-tag">Omnichannel</span>
                        <span className="pv-orb"></span>
                        <span className="pv-ico">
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
                            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                          </svg>
                        </span>
                        <span className="pv-title">Messaging</span>
                        <span className="pv-desc">
                          Deliver transactional, OTP and promotional messages securely and timely to the consumer.
                        </span>
                        <span className="pv-go">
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
                    </div>
                  </div>
                </li>
                <li>
                  <a className="nl" href="/about">
                    About
                    <span className="chev">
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
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </span>
                  </a>
                  <div className="mm">
                    <div className="mm-inner">
                      <div className="mm-intro">
                        <span className="mm-kick">Company</span>
                        <h4>Built for SMBs &amp; start-ups.</h4>
                        <p>Hyderabad HQ · Bengaluru · Gurugram · California. 80+ active clients.</p>
                        <a className="btn btn-dark btn-sm" href="/contact">
                          Contact us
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
                      <div className="mm-list">
                        <a
                          className="mm-item"
                          href="/about"
                          style={{ '--i': '0' }}
                          data-title="About Keyblocks"
                          data-desc="Who we are and how we work"
                        >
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
                              <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>About Keyblocks</strong>
                            <small>Who we are and how we work</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/about#approach"
                          style={{ '--i': '1' }}
                          data-title="Our Approach"
                          data-desc="Discover · Define · Deliver · Demonstrate"
                        >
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
                              <circle cx="12" cy="12" r="10" />
                              <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Our Approach</strong>
                            <small>Discover · Define · Deliver · Demonstrate</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/about#leadership"
                          style={{ '--i': '2' }}
                          data-title="Leadership"
                          data-desc="The people leading Keyblocks"
                        >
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
                          <span className="mm-txt">
                            <strong>Leadership</strong>
                            <small>The people leading Keyblocks</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/results"
                          style={{ '--i': '3' }}
                          data-title="Results"
                          data-desc="Success stories and client outcomes"
                        >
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
                          <span className="mm-txt">
                            <strong>Results</strong>
                            <small>Success stories and client outcomes</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/careers"
                          style={{ '--i': '4' }}
                          data-title="Careers"
                          data-desc="Join a team that grows and wins"
                        >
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
                              <rect x="2" y="7" width="20" height="14" rx="2" />
                              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Careers</strong>
                            <small>Join a team that grows and wins</small>
                          </span>
                          <span className="mm-arr">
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
                        <a
                          className="mm-item"
                          href="/contact"
                          style={{ '--i': '5' }}
                          data-title="Contact Us"
                          data-desc={'Offices in India & USA'}
                        >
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
                              <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                              <circle cx="12" cy="10" r="3" />
                            </svg>
                          </span>
                          <span className="mm-txt">
                            <strong>Contact Us</strong>
                            <small>Offices in India &amp; USA</small>
                          </span>
                          <span className="mm-arr">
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
                      <a className="mm-pv" href="/about">
                        <span className="pv-tag">Keyblocks</span>
                        <span className="pv-orb"></span>
                        <span className="pv-ico">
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
                            <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                          </svg>
                        </span>
                        <span className="pv-title">About Keyblocks</span>
                        <span className="pv-desc">Who we are and how we work</span>
                        <span className="pv-go">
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
                    </div>
                  </div>
                </li>
                <li>
                  <a className="nl" href="/careers">
                    Careers
                  </a>
                </li>
                <li>
                  <a className="nl" href="/results">
                    Results
                  </a>
                </li>
                <li className="nav-ind" aria-hidden="true"></li>
              </ul>
            </nav>
            <div className="header-cta">
              <a className="call-btn" href="tel:+919154160948" aria-label="Call us">
                <span className="cb-ico">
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
                <span className="cb-txt">
                  <small>Talk to an expert</small>
                  <b>+91 91541 60948</b>
                </span>
              </a>
              <a className="btn btn-red btn-sm hdr-cta" href="/book-appointment">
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
              <button className="burger" aria-label="Open menu" aria-expanded="false">
                <span></span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <div className="mobile-nav">
        <div className="m-group">
          <button type="button">
            Strategy{' '}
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div className="m-sub">
            <div>
              <a href="/strategy">All strategy</a>
              <a href="/strategy#business-strategy">Business Strategy</a>
              <a href="/strategy#brand-strategy">Brand Strategy</a>
              <a href="/strategy#digital-strategy">Digital Strategy</a>
              <a href="/strategy#technical-strategy">Technical Strategy</a>
              <a href="/strategy#marketing-sales-strategy">Marketing &amp; Sales</a>
              <a href="/strategy#operational-strategy">Operational Strategy</a>
            </div>
          </div>
        </div>
        <div className="m-group">
          <button type="button">
            Services{' '}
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div className="m-sub">
            <div>
              <a href="/services">All services</a>
              <a href="/services#market-research">Market Research &amp; Audits</a>
              <a href="/services#smm-seo-ppc">SMM, SEO, PPC</a>
              <a href="/services#website-crm">Website Dev &amp; CRM Integration</a>
              <a href="/services#branding">Branding &amp; Creative Content</a>
              <a href="/services#sales-workforce">Marketing &amp; Sales Workforce</a>
              <a href="/services#media-pr">Media PR + Investor Relations</a>
              <a href="/services#it-staffing">IT Staffing &amp; Consulting</a>
            </div>
          </div>
        </div>
        <div className="m-group">
          <button type="button">
            Products{' '}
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div className="m-sub">
            <div>
              <a href="/products">All products</a>
              <a href="/products#messaging">Messaging</a>
              <a href="/products#rcs">RCS</a>
              <a href="/products#whatsapp">WhatsApp Business API</a>
              <a href="/products#voice">Voice</a>
              <a href="/products#email">Email</a>
              <a href="/products#chatbot">ChatBot</a>
              <a href="/products#smsc">SMSC</a>
            </div>
          </div>
        </div>
        <div className="m-group">
          <button type="button">
            About{' '}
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
              <path d="m6 9 6 6 6-6" />
            </svg>
          </button>
          <div className="m-sub">
            <div>
              <a href="/about">About Keyblocks</a>
              <a href="/about#approach">Our Approach</a>
              <a href="/about#leadership">Leadership</a>
              <a href="/results">Results</a>
              <a href="/careers">Careers</a>
              <a href="/contact">Contact Us</a>
            </div>
          </div>
        </div>
        <div className="m-group">
          <a href="/careers">Careers</a>
        </div>
        <div className="m-group">
          <a href="/results">Results</a>
        </div>
        <div className="m-group">
          <a href="/contact">Contact</a>
        </div>
        <div className="m-hl">
          <span>Highlights</span>
          <div>
            <a href="/services#smm-seo-ppc">Digital Marketing</a>
            <a href="/services#branding">Brand Designing</a>
            <a href="/services#market-research">Audit Reports</a>
            <a href="/services#smm-seo-ppc">Social Media Marketing</a>
            <a href="/services#branding">Outdoor Marketing</a>
            <a href="/services#website-crm">AI Apps Development</a>
          </div>
        </div>
        <div className="btn-group">
          <a className="btn btn-red" href="/book-appointment">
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
          <a className="btn btn-light" href="tel:+919154160948">
            Call us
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
    </>
  );
}
