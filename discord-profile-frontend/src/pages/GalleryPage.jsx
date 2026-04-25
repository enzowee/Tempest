function GalleryPage({ onNavigate, currentPath }) {
  const videos = [
    {
      id: '6B8uzIfGzw0'
    }
  ]

  return (
    <main className="page-shell" style={{ width: '100%', alignItems: 'center', justifyContent: 'center' }}>
      <section className="gallery-grid" style={{ width: 'min(760px, 100%)', transform: 'translateY(-18px)' }}>
        {videos.map((video) => (
          <article key={video.id} className="gallery-card" style={{ padding: '14px' }}>
            <div
              style={{
                position: 'relative',
                width: '100%',
                paddingTop: '56.25%',
                borderRadius: '12px',
                overflow: 'hidden',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(0, 0, 0, 0.35)'
              }}
            >
              <iframe
                title="Gallery video"
                src={`https://www.youtube.com/embed/${video.id}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  border: 0
                }}
              />
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default GalleryPage