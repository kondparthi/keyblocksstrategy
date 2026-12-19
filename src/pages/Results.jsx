// Results page — converted from the static build. Edit content directly in this JSX.
export default function Results() {
  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 0, 0, "white", "LEADS"], [1, 0, 0, "white", "ROI"], [1, 1, 0, "black", "REACH"], [2, 0, 0, "white", "SALES"], [2, 1, 0, "black", "BRAND"], [2, 2, 0, "red", "GROW"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>Results</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> Our growth memories
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>Strategic measures,</span>
              </span>
              <span className="ln">
                <span data-split>driving real</span>{' '}
                <span className="rot">
                  <b>growth.</b>
                  <b>revenue.</b>
                  <b>leads.</b>
                  <b>reach.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              Real outcomes for real businesses — from <b>school admissions and franchise expansion</b> to revenue,
              leads and digital reach.
            </p>
            <div className="btn-group" data-reveal style={{ '--d': '500' }}>
              <a className="btn btn-red" href="/book-appointment">
                Be our next success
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
              <a className="btn btn-light" href="#numbers">
                See the numbers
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
                <b data-count="3400">0</b>
                <b>+</b>
                <small>Admissions</small>
              </div>
              <div>
                <b></b>
                <b data-count="130">0</b>
                <b>+</b>
                <small>Franchise units</small>
              </div>
              <div>
                <b></b>
                <b data-count="1002">0</b>
                <b>%</b>
                <small>Footprint</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D blocks">
            <div className="stage" id="heroStage" style={{ '--cx': '-1.5', '--cy': '0.5', '--cz': '0.0' }}>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '0' }} data-label="LEADS"></div>
              <div className="cube" style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '1' }} data-label="ROI"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '1', '--z': '0', '--i': '2' }}
                data-label="REACH"
              ></div>
              <div className="cube" style={{ '--x': '2', '--y': '0', '--z': '0', '--i': '3' }} data-label="SALES"></div>
              <div
                className="cube black"
                style={{ '--x': '2', '--y': '1', '--z': '0', '--i': '4' }}
                data-label="BRAND"
              ></div>
              <div
                className="cube red"
                style={{ '--x': '2', '--y': '2', '--z': '0', '--i': '5' }}
                data-label="GROW"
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
                  <path d="m22 7-8.5 8.5-5-5L2 17" />
                  <path d="M16 7h6v6" />
                </svg>
              </span>
              <div>
                <b>1,002%</b>
                <small>Digital footprint</small>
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <div>
                <b>2.5 Lacs</b>
                <small>Leads generated</small>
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
                <b>₹11.2Cr</b>
                <small>Sales revenue growth</small>
              </div>
            </div>
            <span className="hint3">Move your mouse · drag to rotate · hover a block</span>
          </div>
        </div>
      </section>

      <section className="sec" id="numbers" style={{ paddingTop: '50px' }}>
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
                <em>01</em> Proven results
              </span>
              <h2>
                Data-driven growth, <span className="hl">real numbers.</span>
              </h2>
              <p>Six outcomes our clients achieved with Keyblocks.</p>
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
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>02</em> Success stories
            </span>
            <h2>
              Growth across <span className="hl">every industry.</span>
            </h2>
          </div>
          <div className="tgrid three">
            <article className="tc tilt" data-reveal>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1552664730-d307ca884978?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Education</span>
                <h3>3,400+ more admissions</h3>
                <p>Admissions growth for schools through integrated digital campaigns.</p>
              </div>
            </article>
            <article className="tc tilt" data-reveal style={{ '--d': '100' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Food &amp; franchise</span>
                <h3>130+ new franchise units</h3>
                <p>Brand and franchise marketing supporting expansion into new units.</p>
              </div>
            </article>
            <article className="tc tilt" data-reveal style={{ '--d': '200' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Healthcare</span>
                <h3>1,002% digital footprint</h3>
                <p>Digital presence building that multiplied online visibility.</p>
              </div>
            </article>
            <article className="tc tilt" data-reveal>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Revenue</span>
                <h3>₹11.2Cr sales growth</h3>
                <p>Marketing and sales strategy tied directly to revenue growth.</p>
              </div>
            </article>
            <article className="tc tilt" data-reveal style={{ '--d': '100' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Lead generation</span>
                <h3>2.5 Lacs more leads</h3>
                <p>Lead generation programmes across digital channels.</p>
              </div>
            </article>
            <article className="tc tilt" data-reveal style={{ '--d': '200' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Launches</span>
                <h3>79+ product launches</h3>
                <p>Go-to-market planning and launch support for new products.</p>
              </div>
            </article>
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
                <div className="ba-toggle">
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

      <section className="sec alt" id="clients">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>04</em> Client love
            </span>
            <h2>
              In our <span className="hl">clients' words.</span>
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
                  src={'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=900&q=75&auto=format&fit=crop'}
                  alt="Team in a strategy session"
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
                  <b>130+</b>
                  <small>Franchise units</small>
                </div>
                <div className="ts dark" data-reveal="right" style={{ '--d': '200' }}>
                  <b>79+</b>
                  <small>Product launches</small>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="conveyor">
        <div className="cv-label">
          <span className="live"></span> SaaS &amp; tech partners · Featured in
        </div>
        <div className="cv-stage">
          <div className="cv-row">
            <div className="cv-track">
              <span className="hc">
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
                  <b>HubSpot</b>
                  <small>CRM partner</small>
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <span>
                  <b>WordPress</b>
                  <small>Websites</small>
                </span>
              </span>
              <span className="hc">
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
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
                <span>
                  <b>Mailchimp</b>
                  <small>Email</small>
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
                    <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
                  </svg>
                </span>
                <span>
                  <b>Shopify</b>
                  <small>E-commerce</small>
                </span>
              </span>
              <span className="hc">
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
                    <rect x="2" y="2" width="20" height="8" rx="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" />
                    <path d="M6 6h.01M6 18h.01" />
                  </svg>
                </span>
                <span>
                  <b>Microsoft</b>
                  <small>Cloud &amp; apps</small>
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
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    <path d="M14.05 2a9 9 0 0 1 8 7.94M14.05 6A5 5 0 0 1 18 10" />
                  </svg>
                </span>
                <span>
                  <b>Zoom</b>
                  <small>Meetings</small>
                </span>
              </span>
              <span className="hc">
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
                  <b>Dropbox</b>
                  <small>Storage</small>
                </span>
              </span>
              <span className="hc">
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
                  <b>HubSpot</b>
                  <small>CRM partner</small>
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <span>
                  <b>WordPress</b>
                  <small>Websites</small>
                </span>
              </span>
              <span className="hc">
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
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
                <span>
                  <b>Mailchimp</b>
                  <small>Email</small>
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
                    <path d="M13 2 3 14h9l-1 8 10-12h-9z" />
                  </svg>
                </span>
                <span>
                  <b>Shopify</b>
                  <small>E-commerce</small>
                </span>
              </span>
              <span className="hc">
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
                    <rect x="2" y="2" width="20" height="8" rx="2" />
                    <rect x="2" y="14" width="20" height="8" rx="2" />
                    <path d="M6 6h.01M6 18h.01" />
                  </svg>
                </span>
                <span>
                  <b>Microsoft</b>
                  <small>Cloud &amp; apps</small>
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
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    <path d="M14.05 2a9 9 0 0 1 8 7.94M14.05 6A5 5 0 0 1 18 10" />
                  </svg>
                </span>
                <span>
                  <b>Zoom</b>
                  <small>Meetings</small>
                </span>
              </span>
              <span className="hc">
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
                  <b>Dropbox</b>
                  <small>Storage</small>
                </span>
              </span>
            </div>
          </div>
          <div className="cv-row rev">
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>Apollo.io</b>
                  <small>Featured</small>
                </span>
              </span>
              <span className="hc">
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
                  <b>Tofler</b>
                  <small>Featured</small>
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>Justdial</b>
                  <small>Featured</small>
                </span>
              </span>
              <span className="hc">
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
                  <b>Glassdoor</b>
                  <small>Featured</small>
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>AmbitionBox</b>
                  <small>Featured</small>
                </span>
              </span>
              <span className="hc">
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
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
                  </svg>
                </span>
                <span>
                  <b>Google Partner</b>
                  <small>Member</small>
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>Apollo.io</b>
                  <small>Featured</small>
                </span>
              </span>
              <span className="hc">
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
                  <b>Tofler</b>
                  <small>Featured</small>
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>Justdial</b>
                  <small>Featured</small>
                </span>
              </span>
              <span className="hc">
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
                  <b>Glassdoor</b>
                  <small>Featured</small>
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
                    <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
                    <path d="M18 14h-8M15 18h-5M10 6h8v4h-8z" />
                  </svg>
                </span>
                <span>
                  <b>AmbitionBox</b>
                  <small>Featured</small>
                </span>
              </span>
              <span className="hc">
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
                    <circle cx="12" cy="8" r="6" />
                    <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
                  </svg>
                </span>
                <span>
                  <b>Google Partner</b>
                  <small>Member</small>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>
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
              Proven track record of <span className="hl">exceptional results.</span>
            </h2>
            <p>Let's make your business our next success story.</p>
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
