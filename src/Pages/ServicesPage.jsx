export default function ServicesPage() {
  return (
    <main className="section" style={{ paddingTop: '120px' }}>
      <div className="container">
        <div>
          <h1 className="section-title fade-in" style={{ fontSize: 34, margin: 0 }}>
            Our Services
          </h1>
          <p className="section-desc fade-in stagger-1" style={{ marginTop: 10 }}>
            Tharwah Waste provides end‑to‑end waste solutions across Qatar, focused on DH waste,
            scrap, and e‑waste management.
          </p>

          <div className="cards" style={{ marginTop: 40 }}>
            <article className="card scale-in stagger-1">
              <h3>🗑️ DH Waste Collection</h3>
              <p>
                Scheduled daily household (DH) waste pickup with fixed routes, route optimisation,
                and simple reporting for communities and buildings.
              </p>
            </article>
            <article className="card scale-in stagger-2">
              <h3>♻️ Scrap Management</h3>
              <p>
                Collection and handling of bulk metal, construction debris, and industrial scrap,
                with safe loading, transport, and disposal or resale partners.
              </p>
            </article>
            <article className="card scale-in stagger-3">
              <h3>💻 E‑waste Collection</h3>
              <p>
                Secure pickup of electronics, batteries, and IT equipment, routed to authorised
                recyclers to minimise environmental impact.
              </p>
            </article>
          </div>
        </div>
      </div>
    </main>
  )
}

