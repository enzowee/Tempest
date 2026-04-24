function GalleryPage({ onNavigate, currentPath }) {
  return (
    <main className="page-shell" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <h1 style={{ 
        color: 'white', 
        fontWeight: 'bold', 
        fontSize: 'clamp(1.5rem, 5vw, 3rem)',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        textAlign: 'center'
      }}>
        MORE CONTENT COMING SOON
      </h1>
    </main>
  )
}

export default GalleryPage