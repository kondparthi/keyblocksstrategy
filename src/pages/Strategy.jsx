// Strategy page — converted from the static build. Edit content directly in this JSX.
export default function Strategy() {
  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 0, 0, "white", "BIZ"], [1, 0, 0, "black", "TECH"], [2, 0, 0, "white", "OPS"], [0, 0, 1, "white", "BRAND"], [1, 0, 1, "white", "SALES"], [0, 1, 0, "black", "DIGI"], [1, 1, 0, "white", "GTM"], [0, 2, 0, "red", "AI"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>Strategy</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> Strategy consulting · 6 practices
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>Strategy that</span>
              </span>
              <span className="ln">
                <span data-split>thinks ahead for</span>{' '}
                <span className="rot">
                  <b>growth.</b>
                  <b>brands.</b>
                  <b>sales.</b>
                  <b>scale.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              Business, brand, digital, technical, marketing &amp; sales and operational strategy —{' '}
              <b>wired into one growth plan</b> and implemented hands-on by our team.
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
              <a className="btn btn-light" href="#practices">
                Explore practices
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
                <b data-count="6">0</b>
                <b></b>
                <small>Strategy practices</small>
              </div>
              <div>
                <b></b>
                <b data-count="1">0</b>
                <b></b>
                <small>Growth plan</small>
              </div>
              <div>
                <b>₹</b>
                <b data-count="0">0</b>
                <b></b>
                <small>Audit cost</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D blocks">
            <div className="stage" id="heroStage" style={{ '--cx': '-1.5', '--cy': '0.5', '--cz': '-0.5' }}>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '0' }} data-label="BIZ"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '1' }}
                data-label="TECH"
              ></div>
              <div className="cube" style={{ '--x': '2', '--y': '0', '--z': '0', '--i': '2' }} data-label="OPS"></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '1', '--i': '3' }} data-label="BRAND"></div>
              <div className="cube" style={{ '--x': '1', '--y': '0', '--z': '1', '--i': '4' }} data-label="SALES"></div>
              <div
                className="cube black"
                style={{ '--x': '0', '--y': '1', '--z': '0', '--i': '5' }}
                data-label="DIGI"
              ></div>
              <div className="cube" style={{ '--x': '1', '--y': '1', '--z': '0', '--i': '6' }} data-label="GTM"></div>
              <div
                className="cube red"
                style={{ '--x': '0', '--y': '2', '--z': '0', '--i': '7' }}
                data-label="AI"
              ></div>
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
                  <circle cx="12" cy="12" r="10" />
                  <path d="m16.24 7.76-2.12 6.36-6.36 2.12 2.12-6.36z" />
                </svg>
              </span>
              <div>
                <b>6 strategy practices</b>
                <small>One shared plan</small>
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
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <path d="M14 2v6h6M9 15l2 2 4-4" />
                </svg>
              </span>
              <div>
                <b>FREE audit</b>
                <small>For SMBs &amp; start-ups</small>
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
                  <path d="m22 7-8.5 8.5-5-5L2 17" />
                  <path d="M16 7h6v6" />
                </svg>
              </span>
              <div>
                <b>GTM &amp; growth</b>
                <small>Data-led roadmaps</small>
              </div>
            </div>
            <span className="hint3">Move your mouse · drag to rotate · hover a block</span>
          </div>
        </div>
      </section>

      <section className="sec" id="practices" style={{ paddingTop: '50px' }}>
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>01</em> Our practices
            </span>
            <h2>
              Six strategies, <span className="hl">one direction.</span>
            </h2>
            <p>Hover or tap a panel to explore each strategy practice.</p>
          </div>
          <div className="spot-panels" id="spotPanels" data-reveal>
            <div className="sp on t-red" tabIndex="0" id="business-strategy">
              <span className="sp-n">01</span>
              <span className="sp-v">Business Strategy</span>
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
                      <rect x="2" y="7" width="20" height="14" rx="2" />
                      <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                    </svg>
                  </span>
                  <h3>Business Strategy</h3>
                  <p>
                    Tailored strategic solutions to drive sustainable growth, competitiveness, with long-term success —
                    from market feasibility to long-term viability.
                  </p>
                  <div className="sp-tags">
                    <span>Feasibility</span>
                    <span>Business model</span>
                    <span>Expansion</span>
                    <span>Franchise growth</span>
                  </div>
                  <a className="link-arrow" href="/book-appointment">
                    Discuss your plan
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
                  <i style={{ '--h': '42%' }}></i>
                  <i style={{ '--h': '38%' }}></i>
                  <i style={{ '--h': '60%' }}></i>
                  <i style={{ '--h': '56%' }}></i>
                  <i style={{ '--h': '78%' }}></i>
                  <i style={{ '--h': '94%' }}></i>
                  <em>Growth ▲</em>
                </div>
              </div>
            </div>
            <div className="sp t-dark" tabIndex="0" id="brand-strategy">
              <span className="sp-n">02</span>
              <span className="sp-v">Brand Strategy</span>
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
                      <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
                      <path d="M19 17v4M17 19h4" />
                    </svg>
                  </span>
                  <h3>Brand Strategy</h3>
                  <p>
                    Crafting unique brand identities to boost market presence and drive growth — positioning, story and
                    a brand system people remember.
                  </p>
                  <div className="sp-tags">
                    <span>Positioning</span>
                    <span>Brand story</span>
                    <span>Identity</span>
                    <span>Launch</span>
                  </div>
                  <a className="link-arrow" href="/book-appointment">
                    Discuss your brand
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
            <div className="sp t-light" tabIndex="0" id="digital-strategy">
              <span className="sp-n">03</span>
              <span className="sp-v">Digital Strategy</span>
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
                      <circle cx="12" cy="12" r="10" />
                      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                    </svg>
                  </span>
                  <h3>Digital Strategy</h3>
                  <p>
                    Leveraging digital tools to enhance online presence and drive measurable results — a clear roadmap
                    across search, social, content and performance.
                  </p>
                  <div className="sp-tags">
                    <span>Digital maturity</span>
                    <span>Roadmap</span>
                    <span>Channel mix</span>
                    <span>KPIs</span>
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
                    <span className="ln ok">Search visibility</span>
                    <span className="ln ok">Social presence</span>
                    <span className="ln">Paid campaigns</span>
                    <span className="ln ok">Analytics &amp; KPIs</span>
                  </div>
                  <div className="score">
                    <svg viewBox="0 0 36 36">
                      <circle cx="18" cy="18" r="15.9" />
                      <circle className="v" cx="18" cy="18" r="15.9" />
                    </svg>
                    <b>✓</b>
                  </div>
                </div>
              </div>
            </div>
            <div className="sp t-red" tabIndex="0" id="technical-strategy">
              <span className="sp-n">04</span>
              <span className="sp-v">Technical Strategy</span>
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
                  <h3>Technical Strategy</h3>
                  <p>
                    Identify &amp; optimise technical solutions to drive &amp; support business goals with effective
                    implementation — not just recommendations.
                  </p>
                  <div className="sp-tags">
                    <span>Tech stack review</span>
                    <span>CRM &amp; automation</span>
                    <span>Web &amp; app</span>
                    <span>Integrations</span>
                  </div>
                  <a className="link-arrow" href="/services#website-crm">
                    Explore tech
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
                  <div className="lead">Lead → CRM ✅</div>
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
                    Automation
                  </div>
                </div>
              </div>
            </div>
            <div className="sp t-dark" tabIndex="0" id="marketing-sales-strategy">
              <span className="sp-n">05</span>
              <span className="sp-v">Marketing &amp; Sales</span>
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
                      <path d="m22 7-8.5 8.5-5-5L2 17" />
                      <path d="M16 7h6v6" />
                    </svg>
                  </span>
                  <h3>Marketing &amp; Sales</h3>
                  <p>
                    Integrating strategies to boost sales &amp; drive revenue through direct &amp; digital platforms —
                    aligning marketing, sales teams and tools around one pipeline.
                  </p>
                  <div className="sp-tags">
                    <span>GTM strategy</span>
                    <span>Lead funnels</span>
                    <span>Sales process</span>
                    <span>Field sales</span>
                  </div>
                  <a className="link-arrow" href="/book-appointment">
                    Discuss your pipeline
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
                      Leads <b>▲</b> · Sales <b>▲</b>
                    </div>
                  </div>
                  <span className="heart h1">₹</span>
                  <span className="heart h2">★</span>
                  <span className="heart h3">₹</span>
                </div>
              </div>
            </div>
            <div className="sp t-light" tabIndex="0" id="operational-strategy">
              <span className="sp-n">06</span>
              <span className="sp-v">Operational Strategy</span>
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
                      <circle cx="12" cy="12" r="3" />
                      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                    </svg>
                  </span>
                  <h3>Operational Strategy</h3>
                  <p>
                    Streamlining processes across the business to enhance efficiency and support sustainable growth.
                  </p>
                  <div className="sp-tags">
                    <span>Process mapping</span>
                    <span>Automation</span>
                    <span>SOPs</span>
                    <span>Dashboards</span>
                  </div>
                  <a className="link-arrow" href="/book-appointment">
                    Streamline operations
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
                <div className="sp-viz v-ai">
                  <div className="ring"></div>
                  <div className="core">OPS</div>
                  <span className="q">Process mapped ✓</span>
                  <span className="a">Efficiency ▲</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>02</em> One growth brain
            </span>
            <h2>
              Every practice, <span className="hl">wired together.</span>
            </h2>
            <p>Each practice shares the same research, goals and measures — so nothing works in a silo.</p>
          </div>
          <div className="hub" id="hub">
            <svg className="hub-lines" aria-hidden="true"></svg>
            <div className="hub-col">
              <a href="#business-strategy" className="sbox" data-reveal="left">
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
                  <h3>Business</h3>
                  <p>Feasibility, models and expansion.</p>
                </div>
              </a>
              <a href="#brand-strategy" className="sbox" data-reveal="left" style={{ '--d': '120' }}>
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
                  <h3>Brand</h3>
                  <p>Positioning, story and identity.</p>
                </div>
              </a>
              <a href="#digital-strategy" className="sbox" data-reveal="left" style={{ '--d': '240' }}>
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
                  <h3>Digital</h3>
                  <p>Roadmaps, channels and KPIs.</p>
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
                Your
                <br />
                <b>Growth Plan</b>
              </p>
            </div>
            <div className="hub-col">
              <a href="#technical-strategy" className="sbox" data-reveal="right">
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
                  <h3>Technical</h3>
                  <p>Stack, CRM and automation.</p>
                </div>
              </a>
              <a href="#marketing-sales-strategy" className="sbox" data-reveal="right" style={{ '--d': '120' }}>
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
                  <p>GTM, funnels and pipeline.</p>
                </div>
              </a>
              <a href="#operational-strategy" className="sbox" data-reveal="right" style={{ '--d': '240' }}>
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
                  <h3>Operations</h3>
                  <p>Processes, SOPs and dashboards.</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="impact">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>03</em> Before vs after
            </span>
            <h2>
              From guesswork <span className="hl">to a growth plan.</span>
            </h2>
            <p>What changes when every decision follows one strategy.</p>
          </div>
          <div className="ba" id="ba" data-mode="before">
            <div className="ba-chart" data-reveal="left">
              <div className="ba-top">
                <div>
                  <b>Revenue momentum</b>
                  <small>Illustrative growth trajectory</small>
                </div>
                <div className="ba-toggle">
                  <button className="on" data-mode="before">
                    Before
                  </button>
                  <button data-mode="after">With a strategy</button>
                  <span className="ba-knob"></span>
                </div>
              </div>
              <svg
                className="ba-svg"
                viewBox="0 0 640 320"
                preserveAspectRatio="none"
                aria-label="Before and after chart"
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
                  d="M40 230 C90 220 120 246 160 232 S230 214 270 238 S350 226 390 242 S470 222 510 236 S590 228 630 238 L630 290 L40 290 Z"
                  fill="url(#gBefore)"
                />
                <path
                  className="line before"
                  d="M40 230 C90 220 120 246 160 232 S230 214 270 238 S350 226 390 242 S470 222 510 236 S590 228 630 238"
                />
                <path
                  className="area after"
                  d="M40 230 C90 226 120 218 160 206 S230 186 270 170 S350 142 390 124 S470 96 510 78 S590 54 630 40 L630 290 L40 290 Z"
                  fill="url(#gAfter)"
                />
                <path
                  className="line after"
                  d="M40 230 C90 226 120 218 160 206 S230 186 270 170 S350 142 390 124 S470 96 510 78 S590 54 630 40"
                />
                <circle className="dot after" cx="630" cy="40" r="7" />
                <circle className="dot before" cx="630" cy="238" r="6" />
                <g className="ba-x">
                  <text x="40" y="312">
                    Q1
                  </text>
                  <text x="225" y="312">
                    Q2
                  </text>
                  <text x="410" y="312">
                    Q3
                  </text>
                  <text x="600" y="312">
                    Q4
                  </text>
                </g>
              </svg>
              <div className="ba-tip after-tip">Planned, compounding growth</div>
              <div className="ba-tip before-tip">Up and down, no direction</div>
              <div className="ba-legend">
                <span className="lg-b">Without a strategy</span>
                <span className="lg-a">With Keyblocks strategy</span>
              </div>
            </div>
            <div className="ba-side">
              <div className="ba-card before" data-reveal="right">
                <h4>
                  <span className="x">✕</span> Before
                </h4>
                <ul>
                  <li>Decisions made on instinct</li>
                  <li>Marketing and sales pulling apart</li>
                  <li>No clear target customer</li>
                  <li>Processes that don't scale</li>
                </ul>
              </div>
              <div className="ba-card after" data-reveal="right" style={{ '--d': '120' }}>
                <h4>
                  <span className="x">✓</span> With a strategy
                </h4>
                <ul>
                  <li>Research-backed decisions</li>
                  <li>One GTM plan for every team</li>
                  <li>Sharp positioning &amp; messaging</li>
                  <li>Efficient, documented operations</li>
                </ul>
              </div>
              <div className="ba-bars" data-reveal="right" style={{ '--d': '240' }}>
                <div className="bb">
                  <span>Clarity</span>
                  <i>
                    <b style={{ '--b': '25%', '--a': '92%' }}></b>
                  </i>
                </div>
                <div className="bb">
                  <span>Team alignment</span>
                  <i>
                    <b style={{ '--b': '30%', '--a': '88%' }}></b>
                  </i>
                </div>
                <div className="bb">
                  <span>Efficiency</span>
                  <i>
                    <b style={{ '--b': '35%', '--a': '84%' }}></b>
                  </i>
                </div>
                <div className="bb">
                  <span>Predictability</span>
                  <i>
                    <b style={{ '--b': '20%', '--a': '90%' }}></b>
                  </i>
                </div>
              </div>
            </div>
          </div>
          <p className="ba-note">Illustrative example — actual results vary by business.</p>
        </div>
      </section>

      <section className="sec alt">
        <div className="container proc">
          <div className="proc-media">
            <div className="pm-frame">
              <img
                className="pm on"
                data-step="1"
                src={'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&q=75&auto=format&fit=crop'}
                alt="Market analysis report on a laptop"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="2"
                src={'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=1200&q=75&auto=format&fit=crop'}
                alt="Marketing strategy notes"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="3"
                src={'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&q=75&auto=format&fit=crop'}
                alt="Digital analytics dashboard"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="4"
                src={'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=75&auto=format&fit=crop'}
                alt="Celebrating growth"
                loading="lazy"
              />
              <div className="pm-shade"></div>
              <div className="pm-badge">
                <span>Topic</span>
                <b id="procNum">01</b>
                <small>of 04</small>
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
                <em>04</em> Strategy session
              </span>
              <h2>
                What we cover in <span className="hl">your first session.</span>
              </h2>
            </div>
            <div className="steps">
              <div className="step" data-step="1">
                <span className="st-n">01</span>
                <div>
                  <h3>Business market analysis</h3>
                  <p>Where you stand today against competitors, customers and market trends.</p>
                </div>
              </div>
              <div className="step" data-step="2">
                <span className="st-n">02</span>
                <div>
                  <h3>GTM strategy</h3>
                  <p>Who to target, how to position and which channels to prioritise.</p>
                </div>
              </div>
              <div className="step" data-step="3">
                <span className="st-n">03</span>
                <div>
                  <h3>Digital roadmap</h3>
                  <p>The digital tools and campaigns that will move the needle fastest.</p>
                </div>
              </div>
              <div className="step" data-step="4">
                <span className="st-n">04</span>
                <div>
                  <h3>Sales &amp; marketing growth</h3>
                  <p>Exactly what we'd do if we were in your shoes — and the next steps.</p>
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
              Start with a <span className="hl">FREE business audit.</span>
            </h2>
            <p>Includes digital, SEO, SMM, ORM and more — with clear goals for future growth.</p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <a className="btn btn-red" href="/book-appointment?type=audit">
                Get FREE Audit Report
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
