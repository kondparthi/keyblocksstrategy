// "Coming soon" placeholder used for Terms & Conditions and Privacy Policy until the final text is ready.
export default function ComingSoon({ kicker, title, accent, text }) {
  return (
    <section className="soon">
      <div className="container">
        <div className="soon-card" data-reveal>
          <div className="soon-cubes" aria-hidden="true">
            <span></span>
            <span></span>
            <span></span>
          </div>
          <span className="kicker">
            <em>✦</em> {kicker}
          </span>
          <h1>
            {title} <span className="hl">{accent}</span>
          </h1>
          <p className="lead">{text}</p>
          <p className="soon-contact">
            Questions in the meantime? Write to{" "}
            <a href="mailto:info@keyblocksstrategy.com">
              info@keyblocksstrategy.com
            </a>{" "}
            or call <a href="tel:+919154160948">+91 91541 60948</a>.
          </p>
          <div className="btn-group">
            <a className="btn btn-red" href="/">
              Back to home<span className="ic">→</span>
            </a>
            <a className="btn btn-light btn-plain" href="/contact">
              Contact us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
