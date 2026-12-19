export default function NotFound() {
  return (
    <section className="sec" style={{ paddingTop: 200, textAlign: 'center' }}>
      <div className="container">
        <span className="kicker">
          <em>404</em> Page not found
        </span>
        <h1 style={{ margin: '18px 0 14px' }}>
          This page took a <span className="hl">different route.</span>
        </h1>
        <p className="lead" style={{ margin: '0 auto 28px' }}>
          The page you're looking for doesn't exist or has moved.
        </p>
        <a className="btn btn-red" href="/">
          Back to home<span className="ic">→</span>
        </a>
      </div>
    </section>
  );
}
