// Products page — converted from the static build. Edit content directly in this JSX.
export default function Products() {
  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 0, 0, "white", "SMS"], [1, 0, 0, "black", "RCS"], [0, 0, 1, "white", "BOT"], [0, 1, 0, "white", "MAIL"], [0, 2, 0, "red", "WA"], [1, 1, 0, "white", "VOICE"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>Products</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> Customer communication platforms
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>Every conversation,</span>
              </span>
              <span className="ln">
                <span data-split>every channel,</span>{' '}
                <span className="rot">
                  <b>one platform.</b>
                  <b>automated.</b>
                  <b>on time.</b>
                  <b>AI-ready.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              SMS, RCS, WhatsApp Business API, Voice, Email, AI chatbots and SMSC —{' '}
              <b>deliver alerts, OTPs and campaigns</b> and turn messages into customer journeys.
            </p>
            <div className="btn-group" data-reveal style={{ '--d': '500' }}>
              <a className="btn btn-red" href="/book-appointment?type=demo">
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
              <a className="btn btn-light" href="#product-list">
                Explore products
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
                <small>Channels</small>
              </div>
              <div>
                <b></b>
                <b data-count="2">0</b>
                <b>B+</b>
                <small>WhatsApp users</small>
              </div>
              <div>
                <b></b>
                <b data-count="80">0</b>
                <b>%</b>
                <small>More RCS engagement</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D blocks">
            <div className="stage" id="heroStage" style={{ '--cx': '-1.0', '--cy': '0.5', '--cz': '-0.5' }}>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '0' }} data-label="SMS"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '1' }}
                data-label="RCS"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '1', '--i': '2' }} data-label="BOT"></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '0', '--i': '3' }} data-label="MAIL"></div>
              <div
                className="cube red"
                style={{ '--x': '0', '--y': '2', '--z': '0', '--i': '4' }}
                data-label="WA"
              ></div>
              <div className="cube" style={{ '--x': '1', '--y': '1', '--z': '0', '--i': '5' }} data-label="VOICE"></div>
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
                  <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                </svg>
              </span>
              <div>
                <b>WhatsApp API</b>
                <small>2B+ users reachable</small>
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
                  <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
                  <path d="M19 17v4M17 19h4" />
                </svg>
              </span>
              <div>
                <b>RCS</b>
                <small>Up to 80% more engagement</small>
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
                  <path d="M12 8V4H8" />
                  <rect x="4" y="8" width="16" height="12" rx="2" />
                  <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
                </svg>
              </span>
              <div>
                <b>AI ChatBots</b>
                <small>24/7 conversations</small>
              </div>
            </div>
            <span className="hint3">Move your mouse · drag to rotate · hover a block</span>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: '50px' }}>
        <div className="container demo">
          <div data-reveal="left">
            <span className="kicker">
              <em>01</em> See it in action
            </span>
            <h2 style={{ fontSize: 'clamp(2.2rem,4.6vw,3.6rem)', margin: '16px 0 14px' }}>
              Conversations that <span className="hl">book, sell and support.</span>
            </h2>
            <p className="lead">
              Combine WhatsApp, SMS, RCS and AI chatbots into one automated journey — from first enquiry to confirmed
              booking, with every lead synced to your CRM.
            </p>
            <ul className="ticks" style={{ margin: '22px 0 28px' }}>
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
                Verified brand profiles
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
                Interactive buttons &amp; menus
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
                24/7 AI replies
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
                CRM &amp; API integrations
              </li>
            </ul>
            <div className="btn-group">
              <a className="btn btn-red" href="/book-appointment?type=demo">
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
              <a className="btn btn-light" href="https://wa.me/919154160948" target="_blank" rel="noopener">
                WhatsApp us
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
                    <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
          <div data-reveal="zoom">
            <div className="phone">
              <div className="phone-screen">
                <div className="ph-head">
                  <span className="av">K</span>
                  <div>
                    <b>Your Brand ✓</b>
                    <small>online</small>
                  </div>
                </div>
                <div className="ph-body">
                  <div className="bubble out">Hi, I'd like to know about admissions 👋</div>
                  <div className="bubble in">
                    Hello! 😊 Thanks for reaching out. What would you like to do?
                    <div className="btns">
                      <span>📅 Book a campus visit</span>
                      <span>📄 Download brochure</span>
                      <span>💬 Talk to a counsellor</span>
                    </div>
                  </div>
                  <div className="bubble out">📅 Book a campus visit</div>
                  <div className="bubble in typing-b">
                    <i></i>
                    <i></i>
                    <i></i>
                  </div>
                  <div className="bubble in">
                    Great choice! Your visit is confirmed for <b>Saturday, 11:00 AM</b>. We've sent the details by SMS
                    &amp; email ✅
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="product-list">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>02</em> What we offer
            </span>
            <h2>
              Seven channels to <span className="hl">reach every customer.</span>
            </h2>
            <p>
              Use them individually or orchestrate them together — with reliable delivery, analytics and CRM
              integrations.
            </p>
          </div>
          <div className="g4x">
            <div className="tb red tilt" id="whatsapp" data-reveal>
              <span className="tag-t">Most popular</span>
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
              <h3>WhatsApp Business API</h3>
              <p>
                Reach more than 2 billion users with fast, reliable, encrypted and AI/ML-enabled WhatsApp Business API.
              </p>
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
                  Green-tick brand profile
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
                  Bulk campaigns &amp; templates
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
                  Chatbot &amp; CRM integration
                </li>
              </ul>
            </div>
            <div className="tb tilt" id="messaging" data-reveal style={{ '--d': '80' }}>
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
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                </svg>
              </span>
              <h3>Messaging (SMS)</h3>
              <p>Deliver your transactional, OTPs and promotional messages securely and timely to the consumer.</p>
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
                  OTP &amp; alerts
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
                  DLT-compliant promotions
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
                  Delivery reports
                </li>
              </ul>
            </div>
            <div className="tb dark tilt" id="rcs" data-reveal style={{ '--d': '160' }}>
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
                  <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
                  <path d="M19 17v4M17 19h4" />
                </svg>
              </span>
              <h3>RCS</h3>
              <p>Level up the messaging game to create a dynamic customer experience with 80% more engagement.</p>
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
                  Rich cards &amp; carousels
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
                  Suggested replies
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
                  Verified sender
                </li>
              </ul>
            </div>
            <div className="tb tilt" id="voice" data-reveal style={{ '--d': '240' }}>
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
                  <path d="M14.05 2a9 9 0 0 1 8 7.94M14.05 6A5 5 0 0 1 18 10" />
                </svg>
              </span>
              <h3>Voice</h3>
              <p>Procure a scalable voice experience for the consumers and grow the service portfolio.</p>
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
                  IVR &amp; call routing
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
                  Voice broadcast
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
                  Click-to-call
                </li>
              </ul>
            </div>
            <div className="tb tilt" id="email" data-reveal>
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
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="m22 7-10 6L2 7" />
                </svg>
              </span>
              <h3>Email</h3>
              <p>Power up the campaigns with the most cost-effective and high ROI email solutions.</p>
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
                  Transactional &amp; bulk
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
                  Templates &amp; automation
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
                  Open &amp; click analytics
                </li>
              </ul>
            </div>
            <div className="tb dark tilt" id="chatbot" data-reveal style={{ '--d': '80' }}>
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
                  <path d="M12 8V4H8" />
                  <rect x="4" y="8" width="16" height="12" rx="2" />
                  <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
                </svg>
              </span>
              <h3>ChatBot</h3>
              <p>
                Automate the company's offering by creating a personalized conversational AI-bot to improve the customer
                journey.
              </p>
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
                  Website &amp; WhatsApp bots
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
                  Lead capture &amp; booking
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
                  Human hand-off
                </li>
              </ul>
            </div>
            <div className="tb tilt" id="smsc" data-reveal style={{ '--d': '160' }}>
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
                  <rect x="2" y="2" width="20" height="8" rx="2" />
                  <rect x="2" y="14" width="20" height="8" rx="2" />
                  <path d="M6 6h.01M6 18h.01" />
                </svg>
              </span>
              <h3>SMSC</h3>
              <p>A solution for stable and efficient message delivery with our high-performance system.</p>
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
                  High-throughput routing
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
                  Carrier-grade reliability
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
                  Real-time monitoring
                </li>
              </ul>
            </div>
            <a
              className="tb red tilt"
              href="/book-appointment?type=demo"
              data-reveal
              style={{ '--d': '240', justifyContent: 'center' }}
            >
              <span className="big-n">7</span>
              <h3>Channels, one partner</h3>
              <p>Not sure which channel fits? We'll recommend the right mix for your customers.</p>
              <span className="link-arrow">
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
              </span>
            </a>
          </div>
        </div>
      </section>

      <section className="sec" data-tabs>
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>03</em> Use cases
            </span>
            <h2>
              Built for <span className="hl">your industry.</span>
            </h2>
          </div>
          <div className="tabs chip-nav">
            <button className="on" data-tab="uc-edu">
              Education
            </button>
            <button data-tab="uc-health">Healthcare</button>
            <button data-tab="uc-re">Real estate</button>
            <button data-tab="uc-retail">Retail &amp; F&amp;B</button>
          </div>
          <div className="tab-panels">
            <div className="tab-panel g3x on" id="uc-edu">
              <div className="tb tilt">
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
                <h3>Admission enquiries</h3>
                <p>WhatsApp bots answer parents 24/7 and book campus visits automatically.</p>
              </div>
              <div className="tb dark tilt">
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
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <h3>Fee &amp; exam alerts</h3>
                <p>Timely SMS and RCS reminders for fees, exams, events and results.</p>
              </div>
              <div className="tb red tilt">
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
                    <path d="M14.05 2a9 9 0 0 1 8 7.94M14.05 6A5 5 0 0 1 18 10" />
                  </svg>
                </span>
                <h3>Voice broadcasts</h3>
                <p>Instant voice announcements to every parent in one click.</p>
              </div>
            </div>
            <div className="tab-panel g3x" id="uc-health">
              <div className="tb tilt">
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
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </span>
                <h3>Appointment booking</h3>
                <p>Patients book, reschedule and get reminders through WhatsApp and SMS.</p>
              </div>
              <div className="tb dark tilt">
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
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
                <h3>Reports delivery</h3>
                <p>Securely share lab reports and prescriptions via email and WhatsApp.</p>
              </div>
              <div className="tb red tilt">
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
                    <path d="M12 8V4H8" />
                    <rect x="4" y="8" width="16" height="12" rx="2" />
                    <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
                  </svg>
                </span>
                <h3>Patient chatbot</h3>
                <p>Answer FAQs on doctors, timings and departments instantly.</p>
              </div>
            </div>
            <div className="tab-panel g3x" id="uc-re">
              <div className="tb tilt">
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
                    <path d="M12 3l1.9 5.8L20 10l-6.1 1.2L12 17l-1.9-5.8L4 10l6.1-1.2z" />
                    <path d="M19 17v4M17 19h4" />
                  </svg>
                </span>
                <h3>Project showcases</h3>
                <p>RCS carousels with floor plans, pricing and site-visit buttons.</p>
              </div>
              <div className="tb dark tilt">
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
                    <path d="M14.05 2a9 9 0 0 1 8 7.94M14.05 6A5 5 0 0 1 18 10" />
                  </svg>
                </span>
                <h3>Lead call routing</h3>
                <p>IVR routes every lead to the right sales executive in seconds.</p>
              </div>
              <div className="tb red tilt">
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
                <h3>Site-visit follow-ups</h3>
                <p>Automated WhatsApp nurturing from enquiry to booking.</p>
              </div>
            </div>
            <div className="tab-panel g3x" id="uc-retail">
              <div className="tb tilt">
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
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                  </svg>
                </span>
                <h3>Order updates</h3>
                <p>OTP, order confirmation and delivery alerts across SMS and WhatsApp.</p>
              </div>
              <div className="tb dark tilt">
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
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
                <h3>Offers &amp; loyalty</h3>
                <p>Personalised email and RCS offers that bring customers back.</p>
              </div>
              <div className="tb red tilt">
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
                    <path d="M12 8V4H8" />
                    <rect x="4" y="8" width="16" height="12" rx="2" />
                    <path d="M2 14h2M20 14h2M15 13v2M9 13v2" />
                  </svg>
                </span>
                <h3>Franchise enquiries</h3>
                <p>Chatbots qualify franchise leads and share brochures instantly.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt">
        <div className="container proc">
          <div className="proc-media">
            <div className="pm-frame">
              <img
                className="pm on"
                data-step="1"
                src={'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&q=75&auto=format&fit=crop'}
                alt="Consultation meeting"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="2"
                src={'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=75&auto=format&fit=crop'}
                alt="Onboarding planning"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="3"
                src={'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=75&auto=format&fit=crop'}
                alt="Developer integrating APIs"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="4"
                src={'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=75&auto=format&fit=crop'}
                alt="Campaign analytics"
                loading="lazy"
              />
              <div className="pm-shade"></div>
              <div className="pm-badge">
                <span>Step</span>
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
                <em>04</em> Getting started
              </span>
              <h2>
                Live in <span className="hl">four simple steps.</span>
              </h2>
            </div>
            <div className="steps">
              <div className="step" data-step="1">
                <span className="st-n">01</span>
                <div>
                  <h3>Consult</h3>
                  <p>We understand your use cases, volumes and integrations.</p>
                </div>
              </div>
              <div className="step" data-step="2">
                <span className="st-n">02</span>
                <div>
                  <h3>Onboard</h3>
                  <p>Account setup, sender IDs, templates and compliance approvals.</p>
                </div>
              </div>
              <div className="step" data-step="3">
                <span className="st-n">03</span>
                <div>
                  <h3>Integrate</h3>
                  <p>Connect APIs to your website, CRM and apps — or use our panel.</p>
                </div>
              </div>
              <div className="step" data-step="4">
                <span className="st-n">04</span>
                <div>
                  <h3>Launch &amp; optimise</h3>
                  <p>Go live with reports, analytics and ongoing support.</p>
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
              See our platforms <span className="hl">in action.</span>
            </h2>
            <p>
              Book a quick demo and we'll show you how SMS, RCS, WhatsApp and AI chat can work together for your
              business.
            </p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <a className="btn btn-red" href="/book-appointment?type=demo">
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
