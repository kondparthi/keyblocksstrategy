// Contact page — converted from the static build. Edit content directly in this JSX.
export default function Contact() {
  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 0, 0, "white", "HELLO"], [1, 0, 0, "black", "CALL"], [0, 1, 0, "white", "MAIL"], [0, 0, 1, "red", "CHAT"], [1, 0, 1, "white", "VISIT"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>Contact</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> Hyderabad · Bengaluru · Gurugram · California
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>Let's talk about</span>
              </span>
              <span className="ln">
                <span data-split>your</span>{' '}
                <span className="rot">
                  <b>next step.</b>
                  <b>growth.</b>
                  <b>brand.</b>
                  <b>goals.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              Tell us about your business and goals. Our team typically responds <b>within one business day</b>.
            </p>
            <div className="btn-group" data-reveal style={{ '--d': '500' }}>
              <a className="btn btn-red" href="#contact-form">
                Write to us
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
                    <path d="M7 17 17 7M7 7h10v10" />
                  </svg>
                </span>
              </a>
            </div>
            <div className="h3-proof" data-reveal style={{ '--d': '650' }}>
              <div>
                <b></b>
                <b data-count="4">0</b>
                <b></b>
                <small>Offices</small>
              </div>
              <div>
                <b></b>
                <b data-count="24">0</b>
                <b>h</b>
                <small>Response time</small>
              </div>
              <div>
                <b></b>
                <b data-count="2">0</b>
                <b></b>
                <small>Countries</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D blocks">
            <div className="stage" id="heroStage" style={{ '--cx': '-1.0', '--cy': '0.0', '--cz': '-0.5' }}>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '0' }} data-label="HELLO"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '1' }}
                data-label="CALL"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '0', '--i': '2' }} data-label="MAIL"></div>
              <div
                className="cube red"
                style={{ '--x': '0', '--y': '0', '--z': '1', '--i': '3' }}
                data-label="CHAT"
              ></div>
              <div className="cube" style={{ '--x': '1', '--y': '0', '--z': '1', '--i': '4' }} data-label="VISIT"></div>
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
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <div>
                <b>+91 91541 60948</b>
                <small>Talk to an expert</small>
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
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </span>
              <div>
                <b>info@</b>
                <small>keyblocksstrategy.com</small>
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
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
              </span>
              <div>
                <b>4 offices</b>
                <small>India &amp; USA</small>
              </div>
            </div>
            <span className="hint3">Move your mouse · drag to rotate · hover a block</span>
          </div>
        </div>
      </section>
      <section className="sec" id="contact-form" style={{ paddingTop: '50px', scrollMarginTop: '90px' }}>
        <div className="container contact-grid">
          <div className="form-card" data-reveal="left">
            <form data-form action="/form-handler.php" method="post">
              <input type="hidden" name="form_type" defaultValue="Contact Enquiry" />
              <h3>Write to us</h3>
              <p className="small">Fields marked * are required.</p>
              <div className="form-grid">
                <div className="field">
                  <input type="text" name="name" placeholder=" " required />
                  <label>Your name*</label>
                  <div className="msg">Please enter your name</div>
                </div>
                <div className="field">
                  <input type="email" name="email" placeholder=" " required />
                  <label>Your email*</label>
                  <div className="msg">Please enter a valid email</div>
                </div>
                <div className="field">
                  <input type="tel" name="phone" placeholder=" " required />
                  <label>Phone number*</label>
                  <div className="msg">Please enter a valid phone number</div>
                </div>
                <div className="field">
                  <input type="text" name="company" placeholder=" " />
                  <label>Company</label>
                </div>
                <div className="field full">
                  <select name="service" required>
                    <option value="">Select a service</option>
                    <option>Strategy Consulting</option>
                    <option>Market Research &amp; Audits</option>
                    <option>SMM, SEO, PPC</option>
                    <option>Website Dev &amp; CRM Integration</option>
                    <option>Branding &amp; Creative Content</option>
                    <option>Marketing &amp; Sales Workforce</option>
                    <option>Media PR + Investor Relations</option>
                    <option>IT Staffing &amp; Consulting</option>
                    <option>Communication Products (SMS / RCS / WhatsApp)</option>
                    <option>FREE Business Audit</option>
                    <option>Other</option>
                  </select>
                  <label>Interested in*</label>
                  <div className="msg">Please choose a service</div>
                </div>
                <div className="field full">
                  <textarea name="message" placeholder=" " required></textarea>
                  <label>Your message*</label>
                  <div className="msg">Please tell us a little about your requirement</div>
                </div>
                <label className="consent full">
                  <input type="checkbox" name="consent" value="yes" />{' '}
                  <span>
                    I agree to Keyblocks Strategy Consulting Pvt Ltd's{' '}
                    <a href="https://keyblocksstrategy.com/privacy-policy.php">Privacy Policy</a> and consent to receive
                    marketing and transactional updates via RCS, SMS, WhatsApp and email.
                  </span>
                </label>
              </div>
              <div className="form-error">
                Sorry, something went wrong. Please call +91 91541 60948 or email info@keyblocksstrategy.com.
              </div>
              <button className="btn btn-dark" type="submit" style={{ marginTop: '22px' }}>
                Submit enquiry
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
                    <path d="m22 2-7 20-4-9-9-4z" />
                    <path d="M22 2 11 13" />
                  </svg>
                </span>
              </button>
            </form>
            <div className="form-success">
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
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <h3>Thank you!</h3>
              <p className="small">Your message has been received. Our team will get back to you shortly.</p>
            </div>
          </div>
          <div>
            <div className="sec-head left" data-reveal style={{ marginBottom: '22px' }}>
              <span className="kicker">
                <em>01</em> Our offices
              </span>
              <h2 style={{ fontSize: 'clamp(1.8rem,3vw,2.4rem)' }}>
                Visit us <span className="hl">in person.</span>
              </h2>
            </div>
            <div className="offices" style={{ gridTemplateColumns: '1fr' }}>
              <div className="off hq" data-reveal>
                <span className="pin">
                  <svg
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
                <span className="flag">Headquarters</span>
                <h4>Hyderabad, India</h4>
                <p>
                  First Floor, Usha Sri Square, Plot No. 58, Road No. 1, Cyberhills Colony, Janardana Hills, P Janardhan
                  Reddy Nagar, Gachibowli, Hyderabad, Telangana 500081
                </p>
              </div>
              <div className="off" data-reveal style={{ '--d': '80' }}>
                <span className="pin">
                  <svg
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
                <span className="flag">India</span>
                <h4>Bengaluru</h4>
                <p>
                  3rd Floor, Obeya Gusto, No. L, 367, 5th Main Rd, Sector 6, HSR Layout, Bengaluru, Karnataka 560102
                </p>
              </div>
              <div className="off" data-reveal style={{ '--d': '160' }}>
                <span className="pin">
                  <svg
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
                <span className="flag">India</span>
                <h4>Delhi NCR</h4>
                <p>90B, Delhi – Jaipur Expy, Udyog Vihar, Sector 18, Gurugram, Haryana 122008</p>
              </div>
              <div className="off" data-reveal style={{ '--d': '240' }}>
                <span className="pin">
                  <svg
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
                <span className="flag">USA</span>
                <h4>California</h4>
                <p>6060 Sunrise Vista Dr, Suite #3500, Citrus Heights, CA 95610, USA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>02</em> Quick contact
            </span>
            <h2>
              Prefer to <span className="hl">talk now?</span>
            </h2>
          </div>
          <div className="g3x">
            <a className="tb dark tilt" href="tel:+919154160948" data-reveal>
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
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <h3>Call India</h3>
              <p>+91 91541 60948 · Talk to a growth expert.</p>
              <span className="link-arrow">
                Call now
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
            <a className="tb tilt" href="tel:+19162829450" data-reveal style={{ '--d': '100' }}>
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
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </span>
              <h3>Call USA</h3>
              <p>(916) 282-9450 · California office.</p>
              <span className="link-arrow">
                Call now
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
            <a
              className="tb red tilt"
              href="https://wa.me/919154160948"
              target="_blank"
              rel="noopener"
              data-reveal
              style={{ '--d': '200' }}
            >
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
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
              </span>
              <h3>WhatsApp</h3>
              <p>Message us anytime — we reply fast.</p>
              <span className="link-arrow">
                Start chat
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
          <div className="map-wrap" data-reveal="zoom" style={{ marginTop: '30px', borderRadius: '30px' }}>
            <iframe
              title="Keyblocks Hyderabad office map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={
                'https://www.google.com/maps?q=Usha+Sri+Square,+Cyberhills+Colony,+Gachibowli,+Hyderabad+500081&output=embed'
              }
            ></iframe>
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
              Prefer a <span className="hl">scheduled call?</span>
            </h2>
            <p>Pick a time that works best for you and we'll arrange a no-obligation strategy discussion.</p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <a className="btn btn-red" href="/book-appointment">
                Book an appointment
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
