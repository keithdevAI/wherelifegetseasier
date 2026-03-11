container: {
  backgroundColor: '#0a0a0a',
  minHeight: '100vh',
  color: '#ffffff',
  fontFamily: 'sans-serif',
  padding: '20px',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center'
},
nav: {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  width: '100%',
  maxWidth: '1200px',
  padding: '20px 0'
},
logo: {
  fontSize: '24px',
  fontWeight: 'bold',
  color: '#3b82f6',
  letterSpacing: '-1px'
},
hero: {
  textAlign: 'center',
  marginTop: '100px',
  maxWidth: '800px'
},
title: {
  fontSize: '72px',
  fontWeight: '900',
  marginBottom: '20px',
  lineHeight: '1.1'
},
gradientText: {
  background: 'linear-gradient(90deg, #3b82f6, #a855f7)',
  WebkitBackgroundClip: 'text',
  WebkitTextFillColor: 'transparent'
},
subtitle: {
  fontSize: '20px',
  color: '#a3a3a3',
  marginBottom: '40px'
},
buttonPrimary: {
  backgroundColor: '#3b82f6',
  color: 'white',
  padding: '15px 30px',
  borderRadius: '50px',
  border: 'none',
  fontSize: '18px',
  fontWeight: 'bold',
  cursor: 'pointer',
  margin: '0 10px'
},
buttonSecondary: {
  backgroundColor: 'transparent',
  color: 'white',
  padding: '15px 30px',
  borderRadius: '50px',
  border: '1px solid #404040',
  fontSize: '18px',
  cursor: 'pointer'
}
};

export default function App() {
return (
  <div style={styles.container}>
    <nav style={styles.nav}>
      <div style={styles.logo}>Keithdev AI</div>
      <button style={styles.buttonPrimary}>Get Started</button>
    </nav>

    <main style={styles.hero}>
      <h1 style={styles.title}>
        Unlock the <span style={styles.gradientText}>Cinema Within.</span>
      </h1>
      <p style={styles.subtitle}>
        Keithdev AI turns hours of footage into the perfect scene. 
        Upload, search, and extract with pinpoint precision.
      </p>
      <div>
        <button style={styles.buttonPrimary}>Start Extracting</button>
        <button style={styles.buttonSecondary}>View Demo</button>
      </div>
    </main>
  </div>
);
}