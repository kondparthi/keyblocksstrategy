// About page — converted from the static build. Edit content directly in this JSX.
import { useEffect, useState } from "react";

// Leadership — click a card to open the full bio
const TEAM = [
  {
    name: "Ravitheja Mungara",
    ini: "RM",
    short: "CEO / CMO",
    role: "CEO & Chief Marketing Officer",
    g: "linear-gradient(150deg,#ff3a40,#7a0a10)",
    teaser:
      "15+ years in business relationship management, digital marketing, sales and business transformation.",
    bio: [
      "Ravitheja Mungara brings over 15 years of experience in business relationship management, digital marketing, sales, and business transformation. His career spans leading organisations such as ValueLabs, Symbiotic Infotech, and Daily Hunt, where he played a key role in driving growth, product development, and operational efficiency.",
      "With deep expertise in digital strategy, product launches, and client partnerships, Ravitheja leads Keyblocks with a clear strategic vision. His leadership ensures every engagement is focused on outcomes, scalability, and long-term value creation.",
    ],
    tags: ["ValueLabs", "Symbiotic Infotech", "Daily Hunt"],
  },
  {
    name: "Mohan Babu Sompalle",
    ini: "MS",
    short: "CFO",
    role: "Chief Financial Officer",
    g: "linear-gradient(150deg,#3a3a44,#0f0f13)",
    teaser:
      "Leads financial strategy and operational excellence, with a background at IBM, Microsoft and Oracle.",
    bio: [
      "Mohan Babu Sompalle leads financial strategy and operational excellence at Keyblocks. With a strong foundation in software engineering and extensive experience at IBM, Microsoft, and Oracle, he brings a unique blend of technical expertise and financial leadership.",
      "A seasoned entrepreneur, Mohan has successfully founded and managed ventures such as Vaishnav Media and Celeb Media. His strategic insight helps businesses establish strong financial foundations, optimise operations, and scale with confidence.",
    ],
    tags: ["IBM", "Microsoft", "Oracle", "Vaishnav Media", "Celeb Media"],
  },
];

export default function About() {
  const [bio, setBio] = useState(null);
  useEffect(() => {
    if (!bio) return;
    const onKey = (e) => e.key === "Escape" && setBio(null);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [bio]);

  return (
    <>
      <section className="h3-hero inner" id="hero">
        <canvas
          className="gl-hero"
          id="glHero"
          data-blocks={
            '[[0, 0, 0, "white", "TEAM"], [1, 0, 0, "black", "DATA"], [2, 0, 0, "white", "BRAND"], [0, 1, 0, "white", "PLAN"], [1, 1, 0, "red", "GROW"], [0, 2, 0, "red", "K"]]'
          }
          aria-hidden="true"
        ></canvas>
        <canvas className="net-canvas" id="heroNet" aria-hidden="true"></canvas>
        <div className="h3-grid-bg" aria-hidden="true"></div>
        <div className="container h3-hero-grid">
          <div className="h3-copy">
            <div className="crumbs" data-reveal>
              <a href="/">Home</a> / <b>About</b>
            </div>
            <span className="pill" data-reveal>
              <span className="live"></span> About Keyblocks · Hyderabad HQ
            </span>
            <h1 className="h3-title">
              <span className="ln">
                <span data-split>The strategy firm</span>
              </span>
              <span className="ln">
                <span data-split>built to help you</span>{" "}
                <span className="rot">
                  <b>succeed.</b>
                  <b>grow.</b>
                  <b>scale.</b>
                  <b>win.</b>
                </span>
              </span>
            </h1>
            <p className="h3-lead" data-reveal style={{ "--d": "350" }}>
              Keyblocks Strategy Consulting partners with{" "}
              <b>small &amp; medium businesses and start-ups</b> — bringing
              strategy, research, branding, digital marketing and technology
              together under one dedicated team.
            </p>
            <div className="btn-group" data-reveal style={{ "--d": "500" }}>
              <a className="btn btn-red" href="/book-appointment">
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
              <a className="btn btn-light" href="#approach">
                Our approach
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
            <div className="h3-proof" data-reveal style={{ "--d": "650" }}>
              <div>
                <b></b>
                <b data-count="80">0</b>
                <b>+</b>
                <small>Active clients</small>
              </div>
              <div>
                <b></b>
                <b data-count="40">0</b>
                <b>+</b>
                <small>Years experience</small>
              </div>
              <div>
                <b></b>
                <b data-count="4">0</b>
                <b></b>
                <small>Countries</small>
              </div>
            </div>
          </div>
          <div
            className="h3-scene"
            id="heroScene"
            aria-label="Interactive 3D blocks"
          >
            <div
              className="stage"
              id="heroStage"
              style={{ "--cx": "-1.5", "--cy": "0.5", "--cz": "0.0" }}
            >
              <div
                className="cube"
                style={{ "--x": "0", "--y": "0", "--z": "0", "--i": "0" }}
                data-label="TEAM"
              ></div>
              <div
                className="cube black"
                style={{ "--x": "1", "--y": "0", "--z": "0", "--i": "1" }}
                data-label="DATA"
              ></div>
              <div
                className="cube"
                style={{ "--x": "2", "--y": "0", "--z": "0", "--i": "2" }}
                data-label="BRAND"
              ></div>
              <div
                className="cube"
                style={{ "--x": "0", "--y": "1", "--z": "0", "--i": "3" }}
                data-label="PLAN"
              ></div>
              <div
                className="cube red"
                style={{ "--x": "1", "--y": "1", "--z": "0", "--i": "4" }}
                data-label="GROW"
              ></div>
              <div
                className="cube red"
                style={{ "--x": "0", "--y": "2", "--z": "0", "--i": "5" }}
                data-label="K"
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
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </span>
              <div>
                <b>80+ clients</b>
                <small>India · USA · UAE · SG</small>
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
                  <circle cx="12" cy="8" r="6" />
                  <path d="M15.48 12.89 17 22l-5-3-5 3 1.52-9.11" />
                </svg>
              </span>
              <div>
                <b>Google Partner</b>
                <small>Startup India · MSME</small>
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
                  <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                </svg>
              </span>
              <div>
                <b>40+ years</b>
                <small>Combined experience</small>
              </div>
            </div>
            <span className="hint3">
              Move your mouse · drag to rotate · hover a block
            </span>
          </div>
        </div>
      </section>

      <section className="sec" style={{ paddingTop: "40px" }}>
        <div className="container">
          <div className="mvv">
            <div className="tb red tilt" data-reveal>
              <span className="tag-t">Our mission</span>
              <h3>
                Empower small and medium businesses &amp; start-ups to achieve
                their full potential through innovative strategies, expert
                execution and an unwavering commitment to excellence.
              </h3>
            </div>
            <div className="tb mid tilt" data-reveal style={{ "--d": "120" }}>
              <span className="tag-t">Who we are</span>
              <p>
                We believe the key to business success is staying informed and
                ahead of the curve. That's why we're committed to giving you the
                tools and resources you need to achieve your business goals.
              </p>
              <p>
                With <b>40+ years of experience</b>, we bring unmatched
                capabilities, tools and technologies — and deep experience in
                recognising business challenges and the people behind every
                engagement.
              </p>
            </div>
            <div className="tb dark tilt" data-reveal style={{ "--d": "240" }}>
              <span className="tag-t">Our vision</span>
              <h3>
                To be the strategic growth partner SMBs and start-ups trust to
                deliver sustained, profitable growth — in India and beyond.
              </h3>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="approach">
        <div className="container proc">
          <div className="proc-media">
            <div className="pm-frame">
              <img
                className="pm on"
                data-step="1"
                src={
                  "https://images.unsplash.com/photo-1552664730-d307ca884978?w=1200&q=75&auto=format&fit=crop"
                }
                alt="Team workshop with sticky notes"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="2"
                src={
                  "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=1200&q=75&auto=format&fit=crop"
                }
                alt="Planning on a whiteboard"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="3"
                src={
                  "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&q=75&auto=format&fit=crop"
                }
                alt="Team working together on laptops"
                loading="lazy"
              />
              <img
                className="pm"
                data-step="4"
                src={
                  "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=75&auto=format&fit=crop"
                }
                alt="Analytics dashboard"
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
                  <circle
                    className="v"
                    id="procRing"
                    cx="18"
                    cy="18"
                    r="15.9"
                  />
                </svg>
              </div>
            </div>
          </div>
          <div>
            <div className="sec-head left" data-reveal>
              <span className="kicker">
                <em>01</em> Our approach
              </span>
              <h2>
                Discover. Define. Deliver.{" "}
                <span className="hl">Demonstrate.</span>
              </h2>
              <p>
                Collaboration is at the heart of everything we do — strategic
                thinking and hands-on implementation, working in unison.
              </p>
            </div>
            <div className="steps">
              <div className="step" data-step="1">
                <span className="st-n">01</span>
                <div>
                  <h3>Discover</h3>
                  <p>
                    We start by understanding your market, organisation,
                    customers and objectives.
                  </p>
                </div>
              </div>
              <div className="step" data-step="2">
                <span className="st-n">02</span>
                <div>
                  <h3>Define</h3>
                  <p>
                    We identify what matters most and agree priorities, scope,
                    budgets and measures with you.
                  </p>
                </div>
              </div>
              <div className="step" data-step="3">
                <span className="st-n">03</span>
                <div>
                  <h3>Deliver</h3>
                  <p>
                    Our diverse team of experts delivers the agreed scope
                    flawlessly, from start to finish.
                  </p>
                </div>
              </div>
              <div className="step" data-step="4">
                <span className="st-n">04</span>
                <div>
                  <h3>Demonstrate</h3>
                  <p>
                    Honest reporting against the measures agreed at the start —
                    and a clear plan for what's next.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>02</em> What we stand for
            </span>
            <h2>
              Four principles <span className="hl">we work by.</span>
            </h2>
            <p>
              Every engagement is wired to the same values. Hover a principle to
              see the connection.
            </p>
          </div>
          <div className="hub" id="hub">
            <svg className="hub-lines" aria-hidden="true"></svg>
            <div className="hub-col">
              <div className="sbox" data-reveal="left">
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
                    <circle cx="12" cy="12" r="6" />
                    <circle cx="12" cy="12" r="2" />
                  </svg>
                </span>
                <div>
                  <h3>Business first</h3>
                  <p>
                    We focus on outcomes that matter to your organisation, not
                    activity for its own sake.
                  </p>
                </div>
              </div>
              <div className="sbox" data-reveal="left" style={{ "--d": "120" }}>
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
                    <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
                <div>
                  <h3>Full transparency</h3>
                  <p>
                    Clear scope, honest reporting and straight answers — always.
                  </p>
                </div>
              </div>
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
                <b>Values</b>
              </p>
            </div>
            <div className="hub-col">
              <div className="sbox" data-reveal="right">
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
                    <path d="m11 17 2 2a1 1 0 1 0 3-3" />
                    <path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4" />
                    <path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8" />
                  </svg>
                </span>
                <div>
                  <h3>True partnership</h3>
                  <p>
                    We work as an extension of your team, built on trust and
                    mutual respect.
                  </p>
                </div>
              </div>
              <div
                className="sbox"
                data-reveal="right"
                style={{ "--d": "120" }}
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
                    <path d="M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5M9 18h6M10 22h4" />
                  </svg>
                </span>
                <div>
                  <h3>Every business is unique</h3>
                  <p>
                    Tailored strategies for your specific needs — never a
                    one-size-fits-all template.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec alt" id="leadership">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>03</em> Leadership
            </span>
            <h2>
              The people <span className="hl">leading Keyblocks.</span>
            </h2>
            <p>
              A team of experienced strategists passionate about helping
              businesses succeed.
            </p>
          </div>
          <div className="g3x">
            {TEAM.map((m, i) => (
              <button
                type="button"
                key={m.name}
                className="lead3 tilt"
                style={{ "--g": m.g, "--d": String(i * 120) }}
                data-reveal
                onClick={() => setBio(m)}
                aria-label={`Read ${m.name}'s bio`}
              >
                <span className="ini">{m.ini}</span>
                <span className="role">{m.short}</span>
                <h3>{m.name}</h3>
                <p>{m.teaser}</p>
                <span className="bio-link">
                  Read bio <span aria-hidden="true">+</span>
                </span>
              </button>
            ))}
            <a
              href="/careers"
              className="tb dark tilt"
              data-reveal
              style={{ "--d": "240" }}
            >
              <span className="tag-t">Join us</span>
              <span className="big-n">11</span>
              <h3>We're growing our team</h3>
              <p>
                Open roles across client services, marketing, creative,
                technology and sales.
              </p>
              <span className="link-arrow">
                See open positions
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

      <section className="sec">
        <div className="container res-grid">
          <div className="globe-box" data-reveal="zoom">
            <canvas id="lightGlobe" aria-label="Interactive globe"></canvas>
            <span className="hint3" style={{ bottom: "4px" }}>
              Drag to spin
            </span>
          </div>
          <div>
            <div className="sec-head left" data-reveal>
              <span className="kicker">
                <em>04</em> Global presence
              </span>
              <h2>
                Hyderabad HQ, <span className="hl">serving the world.</span>
              </h2>
              <p>Teams and partners across India, USA, UAE and Singapore.</p>
            </div>
            <div className="offices">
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
                  First Floor, Usha Sri Square, Plot No. 58, Road No. 1,
                  Cyberhills Colony, Gachibowli, Hyderabad 500081
                </p>
              </div>
              <div className="off" data-reveal style={{ "--d": "80" }}>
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
                  3rd Floor, Obeya Gusto, 5th Main Rd, Sector 6, HSR Layout,
                  Bengaluru 560102
                </p>
              </div>
              <div className="off" data-reveal style={{ "--d": "160" }}>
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
                <p>
                  90B, Delhi – Jaipur Expy, Udyog Vihar, Sector 18, Gurugram
                  122008
                </p>
              </div>
              <div className="off" data-reveal style={{ "--d": "240" }}>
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
                <p>
                  6060 Sunrise Vista Dr, Suite #3500, Citrus Heights, CA 95610
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="conveyor" aria-label="Industries we support">
        <div className="cv-label">
          <span className="live"></span> Industries we support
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
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  </svg>
                </span>
                <span>
                  <b>Education</b>
                  <small>Schools · Academies</small>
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
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
                <span>
                  <b>Healthcare</b>
                  <small>Hospitals · Clinics</small>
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
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>
                  <b>Real Estate</b>
                  <small>Projects · Builders</small>
                </span>
              </span>
              <span className="hc">
                <span className="hc-ico">
                  <svg className="i" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                </span>
                <span>
                  <b>Hospitality</b>
                  <small>Hotels · Farm stays</small>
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
                  <b>Food &amp; Franchise</b>
                  <small>QSR · Restaurants</small>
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
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </svg>
                </span>
                <span>
                  <b>SaaS &amp; Start-ups</b>
                  <small>Tech · Apps</small>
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
                    <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
                  </svg>
                </span>
                <span>
                  <b>Education</b>
                  <small>Schools · Academies</small>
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
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                  </svg>
                </span>
                <span>
                  <b>Healthcare</b>
                  <small>Hospitals · Clinics</small>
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
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </span>
                <span>
                  <b>Real Estate</b>
                  <small>Projects · Builders</small>
                </span>
              </span>
              <span className="hc">
                <span className="hc-ico">
                  <svg className="i" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01z" />
                  </svg>
                </span>
                <span>
                  <b>Hospitality</b>
                  <small>Hotels · Farm stays</small>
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
                  <b>Food &amp; Franchise</b>
                  <small>QSR · Restaurants</small>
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
                    <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                    <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                    <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                  </svg>
                </span>
                <span>
                  <b>SaaS &amp; Start-ups</b>
                  <small>Tech · Apps</small>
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <span>
                  <b>Matrimony Services</b>
                  <small>Platforms · Bureaus</small>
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
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </span>
                <span>
                  <b>Professional Services</b>
                  <small>Consulting · Legal</small>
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <span>
                  <b>Retail &amp; D2C</b>
                  <small>E-commerce · Stores</small>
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
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </span>
                <span>
                  <b>Manufacturing</b>
                  <small>Industrial · B2B</small>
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
                  <b>IT &amp; Technology</b>
                  <small>Services · Products</small>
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
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span>
                  <b>Clinics &amp; Diagnostics</b>
                  <small>Labs · Specialists</small>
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
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </span>
                <span>
                  <b>Matrimony Services</b>
                  <small>Platforms · Bureaus</small>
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
                    <rect x="2" y="7" width="20" height="14" rx="2" />
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
                  </svg>
                </span>
                <span>
                  <b>Professional Services</b>
                  <small>Consulting · Legal</small>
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
                    <circle cx="12" cy="12" r="10" />
                    <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
                  </svg>
                </span>
                <span>
                  <b>Retail &amp; D2C</b>
                  <small>E-commerce · Stores</small>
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
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
                  </svg>
                </span>
                <span>
                  <b>Manufacturing</b>
                  <small>Industrial · B2B</small>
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
                  <b>IT &amp; Technology</b>
                  <small>Services · Products</small>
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
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </span>
                <span>
                  <b>Clinics &amp; Diagnostics</b>
                  <small>Labs · Specialists</small>
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      <section className="sec">
        <div className="container">
          <div className="sec-head" data-reveal>
            <span className="kicker">
              <em>05</em> Beyond client work
            </span>
            <h2>
              How we <span className="hl">build Keyblocks.</span>
            </h2>
          </div>
          <div className="tgrid three">
            <article className="tc tilt" data-reveal>
              <div className="tc-img">
                <img
                  src={
                    "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=900&q=75&auto=format&fit=crop"
                  }
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">How we work</span>
                <h3>One diverse team</h3>
                <p>
                  Experts in strategy, creative, media and tech working in
                  unison on every project.
                </p>
              </div>
            </article>
            <article className="tc tilt" data-reveal style={{ "--d": "100" }}>
              <div className="tc-img">
                <img
                  src={
                    "https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=900&q=75&auto=format&fit=crop"
                  }
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Collaborations</span>
                <h3>Partners who multiply impact</h3>
                <p>
                  Industry leaders, innovative start-ups and forward-thinking
                  organisations.
                </p>
              </div>
            </article>
            <article className="tc tilt" data-reveal style={{ "--d": "200" }}>
              <div className="tc-img">
                <img
                  src={
                    "https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=900&q=75&auto=format&fit=crop"
                  }
                  alt=""
                  loading="lazy"
                />
              </div>
              <div className="tc-shade"></div>
              <div className="tc-body">
                <span className="tag-t">Resources</span>
                <h3>Insights &amp; case studies</h3>
                <p>
                  Webinars, guides and real-world examples to help founders stay
                  ahead.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>
      <section className="sec" id="cta" style={{ paddingTop: "20px" }}>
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
              Let's discuss <span className="hl">what you're planning.</span>
            </h2>
            <p>
              Tell us about your organisation and objectives — we'll show you
              exactly what we'd do in your shoes.
            </p>
            <div className="btn-group" style={{ justifyContent: "center" }}>
              <a className="btn btn-red" href="/book-appointment">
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
      <div
        className={"modal bio-modal" + (bio ? " open" : "")}
        role="dialog"
        aria-modal="true"
        aria-label={bio ? bio.name : "Bio"}
        onClick={(e) => e.target === e.currentTarget && setBio(null)}
      >
        {bio && (
          <div className="bio-card">
            <button
              className="modal-close"
              aria-label="Close"
              onClick={() => setBio(null)}
            >
              ✕
            </button>
            <div className="bio-head">
              <span className="bio-av" style={{ background: bio.g }}>
                {bio.ini}
              </span>
              <div>
                <h3>{bio.name}</h3>
                <span className="role">{bio.role}</span>
              </div>
            </div>
            {bio.bio.map((para) => (
              <p key={para.slice(0, 20)}>{para}</p>
            ))}
            <div className="bio-tags">
              {bio.tags.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  );
}
