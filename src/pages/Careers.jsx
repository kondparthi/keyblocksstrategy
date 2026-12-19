// Careers page — converted from the static build. Edit content directly in this JSX.
export default function Careers() {
  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 0, 0, "white", "JOIN"], [1, 0, 0, "black", "LEARN"], [0, 0, 1, "white", "TEAM"], [0, 1, 0, "white", "GROW"], [0, 2, 0, "red", "WIN"], [1, 1, 0, "white", "LEAD"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>Careers</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> We're hiring · Hyderabad
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>Careers for people</span>
              </span>
              <span className="ln">
                <span data-split>who want to</span>{' '}
                <span className="rot">
                  <b>grow.</b>
                  <b>win.</b>
                  <b>create.</b>
                  <b>lead.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ '--d': '350' }}>
              Join a team that values <b>creativity, collaboration and continuous growth</b> — where your ideas can
              thrive and your contributions are recognised.
            </p>
            <div className="btn-group" data-reveal style={{ '--d': '500' }}>
              <a className="btn btn-red" href="#positions">
                View open positions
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
              <a className="btn btn-light" href="#apply">
                Send your CV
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
                <b data-count="11">0</b>
                <b></b>
                <small>Open roles</small>
              </div>
              <div>
                <b></b>
                <b data-count="5">0</b>
                <b></b>
                <small>Departments</small>
              </div>
              <div>
                <b></b>
                <b data-count="1">0</b>
                <b></b>
                <small>Great team</small>
              </div>
            </div>
          </div>
          <div className="h3-scene" id="heroScene" aria-label="Interactive 3D blocks">
            <div className="stage" id="heroStage" style={{ '--cx': '-1.0', '--cy': '0.5', '--cz': '-0.5' }}>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '0', '--i': '0' }} data-label="JOIN"></div>
              <div
                className="cube black"
                style={{ '--x': '1', '--y': '0', '--z': '0', '--i': '1' }}
                data-label="LEARN"
              ></div>
              <div className="cube" style={{ '--x': '0', '--y': '0', '--z': '1', '--i': '2' }} data-label="TEAM"></div>
              <div className="cube" style={{ '--x': '0', '--y': '1', '--z': '0', '--i': '3' }} data-label="GROW"></div>
              <div
                className="cube red"
                style={{ '--x': '0', '--y': '2', '--z': '0', '--i': '4' }}
                data-label="WIN"
              ></div>
              <div className="cube" style={{ '--x': '1', '--y': '1', '--z': '0', '--i': '5' }} data-label="LEAD"></div>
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
                  <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                </svg>
              </span>
              <div>
                <b>Paid learning</b>
                <small>Courses &amp; conferences</small>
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
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </span>
              <div>
                <b>Team culture</b>
                <small>Lunches &amp; events</small>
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
                <b>Real benefits</b>
                <small>Bonuses &amp; time off</small>
              </div>
            </div>
            <span className="hint3">Move your mouse · drag to rotate · hover a block</span>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: '50px' }}>
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>01</em> Why Keyblocks
            </span>
            <h2>
              A place to <span className="hl">grow and win.</span>
            </h2>
            <p>We invest in people who want to learn fast, do great work and enjoy the journey together.</p>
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
                <span className="tag-t">Learn</span>
                <h3>Paid professional development</h3>
                <p>We pay you to take courses, read books and attend conferences to level up your skills.</p>
              </div>
            </article>
            <article className="tc tilt" data-reveal style={{ '--d': '100' }}>
              <div className="tc-img">
                <img
                  src={'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=900&q=75&auto=format&fit=crop'}
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Culture</span>
                <h3>Love who you work with</h3>
                <p>We celebrate wins, buy our team lunches and meet up in person for events.</p>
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
                <span className="tag-t">Benefits</span>
                <h3>Benefits you actually want</h3>
                <p>Flexible work hours, benefits, bonuses and plenty of time off for holidays and special occasions.</p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="sec alt" id="positions" style={{ scrollMarginTop: '90px' }}>
        <div className="container" style={{ width: 'min(1000px,92%)' }}>
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>02</em> Open positions
            </span>
            <h2>
              Find your <span className="hl">next role.</span>
            </h2>
            <p>
              We help deserving SaaS &amp; tech brands scale their growth &amp; impact. We're currently looking for:
            </p>
          </div>
          <div className="chip-nav" style={{ marginBottom: '30px' }} data-reveal>
            <button className="on" data-filter="all">
              All roles
            </button>
            <button data-filter="client">Client services</button>
            <button data-filter="marketing">Marketing</button>
            <button data-filter="creative">Creative</button>
            <button data-filter="tech">Technology</button>
            <button data-filter="sales">Sales</button>
          </div>
          <div data-stagger>
            <div className="job" data-dept="client">
              <div className="job-head">
                <div>
                  <h3>Account Manager</h3>
                  <div className="job-meta">
                    <span className="dept">Client services</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Account Manager">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Handle a portfolio of clients for their branding, marketing and development needs. You'll act as the
                    main point of contact between clients and internal teams, ensuring smooth project delivery, client
                    satisfaction and long-term retention.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="client">
              <div className="job-head">
                <div>
                  <h3>Delivery Manager</h3>
                  <div className="job-meta">
                    <span className="dept">Client services</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Delivery Manager">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    A result-oriented and organised Delivery Manager to oversee day-to-day operations of our digital
                    marketing floor and ensure seamless campaign execution — managing teams, ensuring timely delivery of
                    client projects, maintaining quality standards and driving collaboration across departments.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="marketing">
              <div className="job-head">
                <div>
                  <h3>Digital Marketing Executive</h3>
                  <div className="job-meta">
                    <span className="dept">Marketing</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Digital Marketing Executive">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Plan, execute and optimise digital strategies that drive engagement and support client business
                    goals. Collaborate closely with content, design and account teams to deliver high-impact campaigns
                    across SEO, social media, email and paid media platforms.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="client">
              <div className="job-head">
                <div>
                  <h3>Digital Marketing — Client Relationship</h3>
                  <div className="job-meta">
                    <span className="dept">Client services</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Digital Marketing - Client Relationship">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Build and maintain strong client relationships, understand their needs and communicate them
                    effectively to internal teams.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="tech">
              <div className="job-head">
                <div>
                  <h3>Python Full Stack Developer</h3>
                  <div className="job-meta">
                    <span className="dept">Technology</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Python Full Stack Developer">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Join our technology team with strong expertise in backend development using Python frameworks such
                    as Django or Flask, combined with solid front-end development experience.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="creative">
              <div className="job-head">
                <div>
                  <h3>Video Editor</h3>
                  <div className="job-meta">
                    <span className="dept">Creative</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Video Editor">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    A creative, detail-oriented storyteller passionate about video editing and eager to contribute to
                    dynamic digital projects. You should be a quick learner, adaptable, able to work collaboratively
                    across teams and focused on delivering high-quality visual content.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="creative">
              <div className="job-head">
                <div>
                  <h3>Graphic Designer</h3>
                  <div className="job-meta">
                    <span className="dept">Creative</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Graphic Designer">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Create visual concepts that communicate ideas and captivate consumers — designing a variety of
                    materials and ensuring consistency in branding across all projects.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="tech">
              <div className="job-head">
                <div>
                  <h3>Senior React Native Mobile Developer</h3>
                  <div className="job-meta">
                    <span className="dept">Technology</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Senior React Native Mobile Developer">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Lead the development of cross-platform mobile applications using React Native, mentor junior
                    developers and contribute to the architecture and design of our mobile solutions.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="tech">
              <div className="job-head">
                <div>
                  <h3>Senior Java Developer</h3>
                  <div className="job-meta">
                    <span className="dept">Technology</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Senior Java Developer">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Design, develop and maintain enterprise-level applications with strong relational database
                    knowledge, leveraging your expertise in Java and database technologies.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="tech">
              <div className="job-head">
                <div>
                  <h3>Senior Python Developer</h3>
                  <div className="job-meta">
                    <span className="dept">Technology</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply="Senior Python Developer">
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Join our engineering team with strong PostgreSQL database skills and a proven track record of
                    building robust, scalable applications and leading technical initiatives.
                  </div>
                </div>
              </div>
            </div>
            <div className="job" data-dept="sales">
              <div className="job-head">
                <div>
                  <h3>Business Development &amp; Sales Associate</h3>
                  <div className="job-meta">
                    <span className="dept">Sales</span>
                    <span>Hyderabad</span>
                    <span>Full-time</span>
                  </div>
                </div>
                <a className="btn btn-dark btn-sm" href="#" data-apply={'Business Development & Sales Associate'}>
                  Apply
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
                <span className="job-toggle">
                  <svg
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
              </div>
              <div className="job-body">
                <div>
                  <div className="inner">
                    Generate leads, build client relationships and drive business growth through strategic sales and
                    digital marketing efforts.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container proc">
          <div className="proc-media">
            <div className="pm-frame">
              <img
                className="pm on"
                data-step="1"
                src={'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200&q=75&auto=format&fit=crop'}
                alt="Applying online"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="2"
                src={'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=1200&q=75&auto=format&fit=crop'}
                alt="Intro conversation"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="3"
                src={'https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=75&auto=format&fit=crop'}
                alt="Skills discussion"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="4"
                src={'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1200&q=75&auto=format&fit=crop'}
                alt="Welcome to the team"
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
                <em>03</em> Hiring process
              </span>
              <h2>
                Simple, quick <span className="hl">and transparent.</span>
              </h2>
            </div>
            <div className="steps">
              <div className="step" data-step="1">
                <span className="st-n">01</span>
                <div>
                  <h3>Apply</h3>
                  <p>Send your CV and a short note about what you'd love to work on.</p>
                </div>
              </div>
              <div className="step" data-step="2">
                <span className="st-n">02</span>
                <div>
                  <h3>Intro call</h3>
                  <p>A friendly conversation about your experience and goals.</p>
                </div>
              </div>
              <div className="step" data-step="3">
                <span className="st-n">03</span>
                <div>
                  <h3>Skills round</h3>
                  <p>A practical task or technical discussion relevant to the role.</p>
                </div>
              </div>
              <div className="step" data-step="4">
                <span className="st-n">04</span>
                <div>
                  <h3>Offer</h3>
                  <p>Meet the leadership team, agree terms and get onboarded.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="sec" id="apply" style={{ paddingTop: '20px' }}>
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
              <em>★</em> Always hiring talent
            </span>
            <h2>
              Don't see the <span className="hl">right role?</span>
            </h2>
            <p>We're always looking for talented people. Send us your CV and we'll reach out when there's a fit.</p>
            <div className="btn-group" style={{ justifyContent: 'center' }}>
              <a className="btn btn-red" href="#" data-apply="General Application">
                Send your CV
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
              <a className="btn btn-white" href="mailto:info@keyblocksstrategy.com">
                Email us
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
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-10 6L2 7" />
                  </svg>
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="modal" id="applyModal" role="dialog" aria-modal="true" aria-label="Apply for a position">
        <div className="form-card">
          <button className="modal-close" aria-label="Close">
            <svg
              className="i"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
          <form data-form action="/form-handler.php" method="post" encType="multipart/form-data">
            <input type="hidden" name="form_type" defaultValue="Job Application" />
            <span className="eyebrow">Apply now</span>
            <h3 style={{ marginTop: '10px' }}>Join Keyblocks</h3>
            <div className="form-grid">
              <div className="field full">
                <select name="position" required>
                  <option>Account Manager</option>
                  <option>Delivery Manager</option>
                  <option>Digital Marketing Executive</option>
                  <option>Digital Marketing - Client Relationship</option>
                  <option>Python Full Stack Developer</option>
                  <option>Video Editor</option>
                  <option>Graphic Designer</option>
                  <option>Senior React Native Mobile Developer</option>
                  <option>Senior Java Developer</option>
                  <option>Senior Python Developer</option>
                  <option>Business Development &amp; Sales Associate</option>
                  <option>General Application</option>
                </select>
                <label>Position</label>
              </div>
              <div className="field">
                <input type="text" name="name" placeholder=" " required />
                <label>Full name*</label>
                <div className="msg">Please enter your name</div>
              </div>
              <div className="field">
                <input type="email" name="email" placeholder=" " required />
                <label>Email*</label>
                <div className="msg">Please enter a valid email</div>
              </div>
              <div className="field">
                <input type="tel" name="phone" placeholder=" " required />
                <label>Phone*</label>
                <div className="msg">Please enter a valid phone</div>
              </div>
              <div className="field">
                <input type="text" name="experience" placeholder=" " />
                <label>Experience (years)</label>
              </div>
              <div className="field full">
                <input type="url" name="portfolio" placeholder=" " />
                <label>LinkedIn / portfolio URL</label>
              </div>
              <div className="full">
                <span className="field-label">Upload CV (PDF/DOC, max 5 MB)</span>
                <input type="file" name="cv" accept=".pdf,.doc,.docx" style={{ fontSize: '.85rem' }} />
              </div>
              <div className="field full">
                <textarea name="message" placeholder=" "></textarea>
                <label>Why Keyblocks?</label>
              </div>
            </div>
            <div className="form-error">
              Sorry, we couldn't send your application. Please email it to info@keyblocksstrategy.com.
            </div>
            <button className="btn btn-dark" type="submit" style={{ marginTop: '18px' }}>
              Submit application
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
            <h3>Application received!</h3>
            <p className="small">Thank you for your interest. Our team will be in touch soon.</p>
          </div>
        </div>
      </div>
      <div className="cursor-dot" aria-hidden="true"></div>
      <div className="cursor-ring" aria-hidden="true"></div>
    </>
  );
}
