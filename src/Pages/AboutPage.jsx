export default function AboutPage() {
  return (
    <main className="section" style={{ paddingTop: '120px' }}>
      <div className="container">
        <div>
          <h1 className="section-title fade-in" style={{ fontSize: 34, margin: 0 }}>
            About Tharwah Waste
          </h1>
          <p className="section-desc fade-in stagger-1" style={{ marginTop: 10 }}>
            Tharwah Waste is a Qatar‑based waste management company. Our mission is to make disposal,
            recycling, and scrap handling simple and accountable for everyone we serve.
          </p>

          <div className="cards" style={{ marginTop: 40 }}>
            <article className="card slide-up stagger-1">
              <h3>Mission</h3>
              <p>
                Provide safe, reliable DH waste, scrap, and e‑waste services that keep Qatar's
                neighborhoods and workplaces clean.
              </p>
            </article>
            <article className="card slide-up stagger-2">
              <h3>Vision</h3>
              <p>
                Become Qatar's most trusted sustainability partner, turning waste into resources
                through innovation and education.
              </p>
            </article>
            <article className="card slide-up stagger-3">
              <h3>Qatar Based</h3>
              <p>
                Headquartered in Qatar, working closely with local communities, municipalities, and businesses.
              </p>
            </article>
          </div>
        </div>
      </div>
    </main>
  )
}

