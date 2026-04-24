import { useEffect, useRef, useState } from 'react'
import Profile from '../components/Profile'

const ENZO_YOUTUBE_VIDEO_ID = '34Pl2DTuwoQ'
const ENZO_MUSIC_START_SECONDS = 30
let youtubeApiPromise

const loadYouTubeApi = () => {
  if (window.YT?.Player) {
    return Promise.resolve(window.YT)
  }

  if (youtubeApiPromise) {
    return youtubeApiPromise
  }

  youtubeApiPromise = new Promise((resolve) => {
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

  return youtubeApiPromise
}

function EnzoPage({ loading, error, userData, currentPath }) {
  const [entered, setEntered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(65)
  const playerRef = useRef(null)

  useEffect(() => {
    let cancelled = false

    if (!entered) {
      return () => {
        cancelled = true
      }
    }

    loadYouTubeApi().then((YT) => {
      if (cancelled) {
        return
      }

      if (!playerRef.current) {
        playerRef.current = new YT.Player('enzo-youtube-player', {
          videoId: ENZO_YOUTUBE_VIDEO_ID,
          playerVars: {
            autoplay: 1,
            controls: 0,
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            origin: window.location.origin
          },
          events: {
            onReady: (event) => {
              event.target.setVolume(volume)
              event.target.seekTo(ENZO_MUSIC_START_SECONDS, true)
              event.target.playVideo()
              setIsPlaying(true)
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.PLAYING) {
                setIsPlaying(true)
              }

              if (event.data === YT.PlayerState.PAUSED) {
                setIsPlaying(false)
              }
              
              if (event.data === YT.PlayerState.ENDED) {
                setIsPlaying(false)
                event.target.seekTo(ENZO_MUSIC_START_SECONDS, true)
                event.target.playVideo()
              }
            }
          }
        })
        return
      }

      playerRef.current.setVolume(volume)
      playerRef.current.playVideo()
      setIsPlaying(true)
    })

    return () => {
      cancelled = true
    }
  }, [entered])

  useEffect(() => {
    setEntered(false)
    setIsPlaying(false)

    if (playerRef.current) {
      playerRef.current.pauseVideo()
      playerRef.current.seekTo(ENZO_MUSIC_START_SECONDS, true)
    }
  }, [currentPath])

  useEffect(() => {
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy()
        playerRef.current = null
      }
    }
  }, [])

  const toggleMusic = () => {
    if (!playerRef.current || !window.YT?.PlayerState) {
      return
    }

    const state = playerRef.current.getPlayerState()

    if (state === window.YT.PlayerState.PLAYING) {
      playerRef.current.pauseVideo()
      setIsPlaying(false)
      return
    }

    const currentTime = playerRef.current.getCurrentTime?.() || 0
    if (currentTime < ENZO_MUSIC_START_SECONDS) {
      playerRef.current.seekTo(ENZO_MUSIC_START_SECONDS, true)
    }

    playerRef.current.playVideo()
    setIsPlaying(true)
  }

  const handleVolumeChange = (event) => {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)

    if (playerRef.current) {
      playerRef.current.setVolume(nextVolume)
    }
  }

  if (error) {
    return (
      <main className="page-shell">
        <div className="error">{error}</div>
      </main>
    )
  }

  if (loading) {
    return (
      <main className="page-shell">
        <div className="loading">Loading profile...</div>
      </main>
    )
  }

  if (!userData) {
    return (
      <main className="page-shell">
        <div className="no-data">No user data available</div>
      </main>
    )
  }

  if (!entered) {
    return (
      <main className="page-shell enzo-entry-shell">
        <div className="enzo-entry-blur" aria-hidden="true" />
        <button type="button" className="member-entry-gate enzo-entry-gate" onClick={() => setEntered(true)}>
          <span className="member-entry-kicker">click to enter...</span>
        </button>
      </main>
    )
  }

  return (
    <>
      <div className="enzo-page-background" aria-hidden="true" />
      <div className="enzo-page-overlay" aria-hidden="true" />
      <button type="button" className="enzo-back-btn" onClick={() => window.history.back()}>
        <span aria-hidden="true">←</span>
        Back
      </button>

      <main className="page-shell">
        <Profile
          data={userData}
          variant="enzo"
          subtitle="Brother"
          socialLinks={[
            { label: 'YouTube', href: 'https://www.youtube.com/@prcvltmpst', icon: 'youtube' },
            { label: 'TikTok', href: 'https://www.tiktok.com/@1shanglyf', icon: 'tiktok' }
          ]}
        />
      </main>

      <div className="enzo-music-dock">
        <img
          className="enzo-music-cover"
          src={`https://i.ytimg.com/vi/${ENZO_YOUTUBE_VIDEO_ID}/hqdefault.jpg`}
          alt="Track cover"
        />
        <div className="enzo-music-meta">
          <p className="enzo-music-source">YouTube</p>
          <p className="enzo-music-title">Now Playing</p>
        </div>
        <button type="button" className="enzo-music-toggle" onClick={toggleMusic}>
          <span className="sr-only">{isPlaying ? 'Pause' : 'Play'}</span>
          {isPlaying ? (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <rect x="7" y="6" width="3" height="12" rx="1" />
              <rect x="14" y="6" width="3" height="12" rx="1" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M8 6l10 6-10 6V6z" />
            </svg>
          )}
        </button>
        <div className="enzo-music-controls">
          <svg className="enzo-volume-icon" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M3 10v4h4l5 4V6L7 10H3z" />
            <path d="M14.5 8.5a1 1 0 0 1 1.4 0A5 5 0 0 1 17.5 12a5 5 0 0 1-1.6 3.5 1 1 0 0 1-1.4-1.4A3 3 0 0 0 15.5 12a3 3 0 0 0-1-2.1 1 1 0 0 1 0-1.4z" />
          </svg>
          <input
            id="enzo-volume-slider"
            className="enzo-volume-slider"
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={handleVolumeChange}
          />
        </div>
        <div id="enzo-youtube-player" className="enzo-youtube-host" aria-hidden="true" />
      </div>
    </>
  )
}

export default EnzoPage
