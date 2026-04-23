function GalleryPage({ onNavigate, currentPath }) {
  return (
    <main className="page-shell">
      <section className="gallery-grid">
        <article className="gallery-card">
          <h2>Gallery</h2>
          <p>Use this page for profile themes, banners, cards, or future media layouts.</p>
        </article>
        <article className="gallery-card">
          <h3>Background</h3>
          <p>Your video background stays active on every page.</p>
        </article>
        <article className="gallery-card">
          <h3>Music</h3>
          <p>Use this page later for music playback or per-member preference controls.</p>
        </article>
      </section>
    </main>
  )
}

export default GalleryPage