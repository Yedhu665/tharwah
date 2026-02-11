export default function ContactPage() {
  return (
    <main className="section" style={{ paddingTop: '120px' }}>
      <div className="container">
        <div>
          <h1 className="section-title fade-in" style={{ fontSize: 34, margin: 0 }}>
            Contact
          </h1>
          <p className="section-desc fade-in stagger-1" style={{ marginTop: 10 }}>
            Reach out to Tharwah Waste for DH waste, scrap, or e‑waste collection in Qatar. Share a few
            details and our team will get back to you.
          </p>

          <div className="cards" style={{ marginTop: 40, display: 'grid', gridTemplateColumns: '2fr 1.4fr', gap: 24 }}>
            <article className="card slide-up stagger-1" style={{ textAlign: 'left' }}>
              <h3>Send a request</h3>
              <form
                style={{ marginTop: 20, display: 'grid', gap: 16 }}
                onSubmit={(e) => {
                  e.preventDefault()
                  alert('Thank you. We will contact you shortly.')
                }}
              >
                <input
                  type="text"
                  placeholder="Name"
                  required
                  style={{
                    padding: '12px 16px',
                    borderRadius: 12,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'rgba(0,0,0,0.4)',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(52, 199, 89, 0.5)'
                    e.target.style.background = 'rgba(0,0,0,0.5)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.target.style.background = 'rgba(0,0,0,0.4)'
                  }}
                />
                <input
                  type="tel"
                  placeholder="Phone / WhatsApp"
                  required
                  style={{
                    padding: '12px 16px',
                    borderRadius: 12,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'rgba(0,0,0,0.4)',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(52, 199, 89, 0.5)'
                    e.target.style.background = 'rgba(0,0,0,0.5)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.target.style.background = 'rgba(0,0,0,0.4)'
                  }}
                />
                <select
                  required
                  style={{
                    padding: '12px 16px',
                    borderRadius: 12,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'rgba(0,0,0,0.4)',
                    color: 'white',
                    fontSize: '1rem',
                    transition: 'all 0.3s ease'
                  }}
                  defaultValue=""
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(52, 199, 89, 0.5)'
                    e.target.style.background = 'rgba(0,0,0,0.5)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.target.style.background = 'rgba(0,0,0,0.4)'
                  }}
                >
                  <option value="" disabled>
                    Select service type
                  </option>
                  <option>DH Waste</option>
                  <option>Scrap</option>
                  <option>E‑waste</option>
                </select>
                <textarea
                  rows={4}
                  placeholder="Location and short description"
                  style={{
                    padding: '12px 16px',
                    borderRadius: 12,
                    border: '1px solid rgba(255,255,255,0.15)',
                    background: 'rgba(0,0,0,0.4)',
                    color: 'white',
                    fontSize: '1rem',
                    resize: 'vertical',
                    transition: 'all 0.3s ease',
                    fontFamily: 'inherit'
                  }}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(52, 199, 89, 0.5)'
                    e.target.style.background = 'rgba(0,0,0,0.5)'
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255,255,255,0.15)'
                    e.target.style.background = 'rgba(0,0,0,0.4)'
                  }}
                />
                <button type="submit" className="btn primary" style={{ justifySelf: 'flex-start' }}>
                  Submit request
                </button>
              </form>
            </article>

            <article className="card slide-up stagger-2" style={{ textAlign: 'left' }}>
              <h3>Contact details</h3>
              <p style={{ marginTop: 16, color: 'rgba(255,255,255,0.8)' }}>
                Tharwah Waste — Qatar based
              </p>
              <p style={{ marginTop: 12, color: 'rgba(255,255,255,0.7)' }}>
                Email: info@tharwah-waste.com
                <br />
                Phone: +974 0000 0000
              </p>
              <p style={{ marginTop: 16, color: 'rgba(255,255,255,0.7)' }}>
                Operating across Qatar for DH waste, scrap, and e‑waste collection.
              </p>
            </article>
          </div>
        </div>
      </div>
    </main>
  )
}

