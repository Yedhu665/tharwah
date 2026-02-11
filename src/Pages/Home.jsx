export default function Home() {
  return (
    <main style={{ paddingTop: '80px' }}>
      <section className="hero">
        <div className="hero-content">
          <h1 className="hero-title fade-in">Smarter Waste. Cleaner Cities.</h1>
          <p className="hero-subtitle fade-in stagger-1">
            We help communities reduce landfill waste with reliable collection, recycling programs,
            and real-time pickup scheduling—wrapped in a modern, premium experience.
          </p>
          <div className="hero-cta fade-in stagger-2">
            <a className="btn primary" href="#services">
              View Services
            </a>
            <a className="btn secondary" href="#about">
              Our Mission
            </a>
          </div>
        </div>
      </section>

      {/* Video Section */}
      <section className="section" style={{ paddingTop: '60px' }}>
        <div className="container">
          <h2 className="section-title">See How We Work</h2>
          <div className="card" style={{ padding: 0, overflow: 'hidden', marginTop: '40px' }}>
            <video 
              controls 
              style={{ width: '100%', display: 'block' }}
            >
              <source src="/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>
        </div>
      </section>

      {/* Advertisement Section */}
      <section className="section" style={{ paddingTop: '60px' }}>
        <div className="container">
          <div className="cards" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' }}>
            <article className="card scale-in stagger-1" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🎯</div>
              <h3>Special Offer</h3>
              <p>Get 20% off on first month subscription for waste collection services</p>
              <a className="btn primary" href="#contact" style={{ marginTop: '16px' }}>Claim Now</a>
            </article>
            <article className="card scale-in stagger-2" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>📱</div>
              <h3>Download Our App</h3>
              <p>Track your waste collection schedule and manage pickups on the go</p>
              <a className="btn secondary" href="#" style={{ marginTop: '16px' }}>Get App</a>
            </article>
            <article className="card scale-in stagger-3" style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '3rem', marginBottom: '16px' }}>🌱</div>
              <h3>Go Green</h3>
              <p>Join our recycling program and earn rewards for sustainable practices</p>
              <a className="btn secondary" href="#services" style={{ marginTop: '16px' }}>Learn More</a>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <h2 className="section-title">Services</h2>
          <p className="section-desc">
            End‑to‑end waste solutions for homes, businesses, and communities across Qatar.
          </p>
          <div className="cards">
            <article className="card slide-up stagger-1">
              <h3>🗑️ DH Waste Collection</h3>
              <p>
                Daily household waste collection with fixed routes, alerts, and on‑time pickups.
              </p>
            </article>
            <article className="card slide-up stagger-2">
              <h3>♻️ Scrap Collection</h3>
              <p>
                Safe removal and handling of bulk metal, construction, and industrial scrap.
              </p>
            </article>
            <article className="card slide-up stagger-3">
              <h3>💻 BWG Collection</h3>
              <p>
                Responsible pickup and recycling of electronics, batteries, and IT equipment.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container">
          <h2 className="section-title">About</h2>
          <p className="section-desc">
            Tharwah Waste is a Qatar‑based company focused on smart, sustainable waste management.
          </p>
          <div className="cards">
            <article className="card scale-in stagger-1">
              <h3>Our Mission</h3>
              <p>
                Deliver reliable, safe, and efficient waste solutions that keep Qatar cleaner every day.
              </p>
            </article>
            <article className="card scale-in stagger-2">
              <h3>Our Vision</h3>
              <p>
                Build a future where every kilogram of waste is tracked, treated, and reused wherever possible.
              </p>
            </article>
            <article className="card scale-in stagger-3">
              <h3>Qatar Roots</h3>
              <p>
                Proudly operating in Qatar, partnering with local communities and authorities.
              </p>
            </article>
          </div>
        </div>
      </section>
    </main>
  )
}
