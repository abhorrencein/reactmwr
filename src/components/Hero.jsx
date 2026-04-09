export default function Hero() {
  return (
    <section className="panel" id="p-hero">
      <div />
      <div className="pb hero-layout" style={{ position: 'relative' }}>
        <div className="hero-bg" />
        <div className="hero-dots" />
        <div style={{ position: 'relative', zIndex: 1 }}>
          <div className="hero-sub">Data Intelligence for Policy &amp; Strategy</div>
          <h1 className="hero-h">
            India,<br /><em>Measured.</em>
          </h1>
          <p className="hero-dek" style={{ fontFamily: "'Lora', serif", fontStyle: 'italic' }}>
            Six sectors. 26 live indicators from the World Bank. UNDP Human Development indices.
            Compare India against China and the world. Every number sourced, every trend tracked.
          </p>
          <div className="hero-scroll">↓ Scroll to explore</div>
        </div>
      </div>
      <div />
    </section>
  );
}
