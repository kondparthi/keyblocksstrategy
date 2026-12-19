// BookAppointment page — converted from the static build. Edit content directly in this JSX.
export default function BookAppointment() {
  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 0, 0, "white", "PLAN"], [1, 0, 0, "black", "GTM"], [0, 1, 0, "white", "DATA"], [0, 0, 1, "red", "BOOK"], [1, 0, 1, "white", "GROW"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>Book Appointment</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> Free · No obligation
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>Let's create your</span>
              </span>
              <span className="ln">
                <span data-split>strategic</span>{' '}
                <span className="rot">
                  <b>growth plan.</b>
                  <b>roadmap.</b>
                  <b>GTM plan.</b>
                  <b>next move.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              Select a time that works best for you and we'll arrange a <b>no-obligation discussion</b> with a tailored
              growth strategy for your objectives.
            </p>
            <div className="btn-group" data-reveal style={{ '--d': '500' }}>
              <a className="btn btn-red" href="#book-form">
                Book your session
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
              </a>
            </div>
            <div className="h3-proof" data-reveal style={{ '--d': '650' }}>
              <div>
                <b></b>
                <b data-count="30">0</b>
                <b>min</b>
                <small>Strategy call</small>
              </div>
              <div>
                <b>₹</b>
                <b data-count="0">0</b>
                <b></b>
                <small>Cost</small>
              </div>
              <div>
                <b></b>
                <b data-count="4">0</b>
                <b></b>
                <small>Agenda topics</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D blocks">
            <div className="stage" id="heroStage" style={{ '--cx': '-1.0', '--cy': '0.0', '--cz': '-0.5' }}>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '0' }} data-label="PLAN"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '1' }}
                data-label="GTM"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '0', '--i': '2' }} data-label="DATA"></div>
              <div
                className="cube red"
                style={{ '--x': '0', '--y': '0', '--z': '1', '--i': '3' }}
                data-label="BOOK"
              ></div>
              <div className="cube" style={{ '--x': '1', '--y': '0', '--z': '1', '--i': '4' }} data-label="GROW"></div>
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
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
              </span>
              <div>
                <b>Pick a slot</b>
                <small>10 AM – 6:30 PM IST</small>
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
                <small>Optional add-on</small>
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
                  <circle cx="12" cy="12" r="10" />
                  <circle cx="12" cy="12" r="6" />
                  <circle cx="12" cy="12" r="2" />
                </svg>
              </span>
              <div>
                <b>Clear next steps</b>
                <small>Whether or not you hire us</small>
              </div>
            </div>
            <span className="hint3">Move your mouse · drag to rotate · hover a block</span>
          </div>
        </div>
      </section>
      <section className="sec" id="book-form" style={{ paddingTop: '50px', scrollMarginTop: '90px' }}>
        <div className="container book-grid">
          <div className="sticky" data-reveal="left">
            <div className="card" style={{ transform: 'none' }}>
              <h3 className="serif" style={{ fontSize: '1.5rem' }}>
                Meeting agenda
              </h3>
              <ul className="agenda" style={{ marginTop: '10px' }}>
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
                  Business market analysis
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
                  GTM strategy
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
                  Digital roadmap discussion
                </li>
                <li style={{ border: '0' }}>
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
                  Sales and marketing growth
                </li>
              </ul>
            </div>
            <div className="prose" style={{ marginTop: '26px' }}>
              <p>
                Every company wants the same thing:{' '}
                <b style={{ color: 'var(--ink)' }}>a record year of net new revenue.</b>
              </p>
              <p>
                But every company is starting at a different place. In this call, we'll talk about where you're at and
                suggest the next steps for your go-to-market success — and the tools and processes we use to solve
                common growth challenges.
              </p>
              <p>We'll show you exactly what we'd do if we were in your shoes.</p>
            </div>
            <div className="card dark" style={{ marginTop: '26px', transform: 'none' }}>
              <span className="eyebrow light">Prefer to talk now?</span>
              <h3 style={{ color: '#fff', margin: '12px 0 4px' }}>+91 91541 60948</h3>
              <p>Speak directly with our strategy team.</p>
              <div className="btn-group" style={{ marginTop: '16px' }}>
                <a className="btn btn-red btn-sm" href="tel:+919154160948">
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
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                    </svg>
                  </span>
                </a>
                <a className="btn btn-white btn-sm" href="https://wa.me/919154160948" target="_blank" rel="noopener">
                  WhatsApp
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
          </div>
          <div className="form-card" data-reveal="right">
            <form data-form action="/form-handler.php" method="post">
              <input type="hidden" name="form_type" defaultValue="Appointment Request" />
              <h3>Book your session</h3>
              <p className="small">Takes less than a minute.</p>
              <div style={{ marginTop: '22px' }}>
                <span className="field-label">What would you like?</span>
                <div className="seg">
                  <label>
                    <input type="radio" name="meeting_type" value="strategy" defaultChecked />
                    <span>Strategy call</span>
                  </label>
                  <label>
                    <input type="radio" name="meeting_type" value="audit" />
                    <span>FREE audit</span>
                  </label>
                  <label>
                    <input type="radio" name="meeting_type" value="demo" />
                    <span>Product demo</span>
                  </label>
                  <label>
                    <input type="radio" name="meeting_type" value="webinar" />
                    <span>Webinar seat</span>
                  </label>
                </div>
              </div>
              <div className="form-grid">
                <div className="field">
                  <input type="text" name="name" placeholder=" " required />
                  <label>Your name*</label>
                  <div className="msg">Please enter your name</div>
                </div>
                <div className="field">
                  <input type="email" name="email" placeholder=" " required />
                  <label>Work email*</label>
                  <div className="msg">Please enter a valid email</div>
                </div>
                <div className="field">
                  <input type="tel" name="phone" placeholder=" " required />
                  <label>Phone*</label>
                  <div className="msg">Please enter a valid phone</div>
                </div>
                <div className="field">
                  <input type="text" name="company" placeholder=" " required />
                  <label>Company*</label>
                  <div className="msg">Please enter your company</div>
                </div>
                <div className="field">
                  <input type="url" name="website" placeholder=" " />
                  <label>Website (for audit)</label>
                </div>
                <div className="field">
                  <select name="industry">
                    <option>Education</option>
                    <option>Healthcare</option>
                    <option>Real estate</option>
                    <option>Hospitality</option>
                    <option>Food &amp; franchise</option>
                    <option>SaaS / start-up</option>
                    <option>Retail / D2C</option>
                    <option>Other</option>
                  </select>
                  <label>Industry</label>
                </div>
                <div className="field full">
                  <input type="date" name="date" placeholder=" " required />
                  <label>Preferred date*</label>
                  <div className="msg">Please choose a date</div>
                </div>
                <div className="full">
                  <span className="field-label">Preferred time (IST)</span>
                  <div className="slots">
                    <label>
                      <input type="radio" name="time" value="10:00 AM" defaultChecked />
                      <span>10:00 AM</span>
                    </label>
                    <label>
                      <input type="radio" name="time" value="11:30 AM" />
                      <span>11:30 AM</span>
                    </label>
                    <label>
                      <input type="radio" name="time" value="1:00 PM" />
                      <span>1:00 PM</span>
                    </label>
                    <label>
                      <input type="radio" name="time" value="2:30 PM" />
                      <span>2:30 PM</span>
                    </label>
                    <label>
                      <input type="radio" name="time" value="4:00 PM" />
                      <span>4:00 PM</span>
                    </label>
                    <label>
                      <input type="radio" name="time" value="5:30 PM" />
                      <span>5:30 PM</span>
                    </label>
                    <label>
                      <input type="radio" name="time" value="6:30 PM" />
                      <span>6:30 PM</span>
                    </label>
                    <label>
                      <input type="radio" name="time" value="Flexible" />
                      <span>Flexible</span>
                    </label>
                  </div>
                </div>
                <div className="field full">
                  <textarea name="message" placeholder=" "></textarea>
                  <label>What are your goals?</label>
                </div>
                <label className="consent full">
                  <input type="checkbox" name="consent" value="yes" />{' '}
                  <span>
                    I agree to Keyblocks Strategy Consulting Pvt Ltd's{' '}
                    <a href="https://keyblocksstrategy.com/privacy-policy.php">Privacy Policy</a> and consent to receive
                    updates via RCS, SMS, WhatsApp and email.
                  </span>
                </label>
              </div>
              <div className="form-error">Sorry, we couldn't submit your request. Please call +91 91541 60948.</div>
              <button className="btn btn-red" type="submit" style={{ marginTop: '22px' }}>
                Request meeting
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
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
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
              <h3>You're booked in!</h3>
              <p className="small">Thanks — we'll confirm your slot by email and WhatsApp shortly.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec alt">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>↗</em> After you book
            </span>
            <h2>
              What happens <span className="hl">next.</span>
            </h2>
          </div>
          <div className="g3x">
            <div className="tb tilt" data-reveal>
              <span className="big-n">01</span>
              <h3>We confirm your slot</h3>
              <p>You'll receive a calendar invite and meeting link within one business day.</p>
            </div>
            <div className="tb dark tilt" data-reveal style={{ '--d': '100' }}>
              <span className="big-n">02</span>
              <h3>We do our homework</h3>
              <p>Our strategists review your business, website and competitors before the call.</p>
            </div>
            <div className="tb red tilt" data-reveal style={{ '--d': '200' }}>
              <span className="big-n">03</span>
              <h3>You leave with a plan</h3>
              <p>Clear next steps for your growth — whether or not you work with us.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="sec">
        <div className="container tgrid three">
          <article className="tc tilt" data-reveal>
            <div className="tc-img">
              <img
                src={'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=900&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
            </div>
            <div className="tc-shade"></div>
            <div className="tc-body">
              <span className="tag-t">Agenda</span>
              <h3>Business market analysis</h3>
              <p>Where you stand against competitors and trends.</p>
            </div>
          </article>
          <article className="tc tilt" data-reveal style={{ '--d': '100' }}>
            <div className="tc-img">
              <img
                src={'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=900&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
            </div>
            <div className="tc-shade"></div>
            <div className="tc-body">
              <span className="tag-t">Agenda</span>
              <h3>GTM &amp; digital roadmap</h3>
              <p>Who to target, how to position and which channels to use.</p>
            </div>
          </article>
          <article className="tc tilt" data-reveal style={{ '--d': '200' }}>
            <div className="tc-img">
              <img
                src={'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=75&auto=format&fit=crop'}
                alt=""
                loading="lazy"
              />
            </div>
            <div className="tc-shade"></div>
            <div className="tc-body">
              <span className="tag-t">Agenda</span>
              <h3>Sales &amp; marketing growth</h3>
              <p>Exactly what we'd do if we were in your shoes.</p>
            </div>
          </article>
        </div>
      </section>
      <div className="cursor-dot" aria-hidden="true"></div>
      <div className="cursor-ring" aria-hidden="true"></div>
    </>
  );
}
