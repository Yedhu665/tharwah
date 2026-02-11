export default function Footer() {
  return (
    <footer style={{
      background: 'rgba(255, 255, 255, 0.03)',
      backdropFilter: 'blur(20px)',
      borderTop: '1px solid rgba(255, 255, 255, 0.1)',
      padding: '48px 24px',
      marginTop: '120px'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        textAlign: 'center'
      }}>
        <div style={{
          fontSize: '1.5rem',
          fontWeight: '700',
          marginBottom: '16px',
          background: 'linear-gradient(135deg, #34c759, #30d158)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text'
        }}>
          Tharwah
        </div>
        <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem' }}>
          &copy; 2024 Tharwah Waste Management. Smarter Waste. Cleaner Cities.
        </p>
      </div>
    </footer>
  )
}
