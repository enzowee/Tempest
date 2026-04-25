import { useEffect, useRef } from 'react'

let galleryYoutubeApiPromise

const loadYouTubeApi = () => {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT)
  }

  if (galleryYoutubeApiPromise) {
    return galleryYoutubeApiPromise
  }

  galleryYoutubeApiPromise = new Promise((resolve) => {
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]')
    const previousReady = window.onYouTubeIframeAPIReady

    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === 'function') {
        previousReady()
      }
      resolve(window.YT)
    }

    if (!existing) {
      const script = document.createElement('script')
      script.src = 'https://www.youtube.com/iframe_api'
      document.head.appendChild(script)
    }
  })

  return galleryYoutubeApiPromise
}

function GalleryPage({ onGalleryVideoPlayingChange }) {
  const videos = [
    {
      id: '6B8uzIfGzw0'
    }
  ]
  const galleryPlayerRef = useRef(null)

  useEffect(() => {
    let cancelled = false

    loadYouTubeApi().then((YT) => {
      if (cancelled || !videos[0]?.id) {
        return
      }

      galleryPlayerRef.current = new YT.Player('gallery-youtube-player-0', {
        videoId: videos[0].id,
        playerVars: {
          rel: 0,
          playsinline: 1,
          origin: window.location.origin
        },
        events: {
          onStateChange: (event) => {
            if (!window.YT?.PlayerState) {
              return
            }

            const isPlaying = event.data === window.YT.PlayerState.PLAYING
            onGalleryVideoPlayingChange?.(isPlaying)
          }
        }
      })
    })

    return () => {
      cancelled = true
      onGalleryVideoPlayingChange?.(false)

      if (galleryPlayerRef.current) {
        galleryPlayerRef.current.destroy()
        galleryPlayerRef.current = null
      }
    }
  }, [onGalleryVideoPlayingChange])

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
              <div
                id="gallery-youtube-player-0"
                aria-label="Gallery video"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%'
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