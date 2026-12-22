import { useEffect, useRef, useState } from 'react'
import { io } from 'socket.io-client'
import TopNav from './components/TopNav'
import HomePage from './pages/HomePage'
import MembersPage from './pages/MembersPage'
import MemberPage from './pages/MemberPage'
import GalleryPage from './pages/GalleryPage'
import { DEFAULT_BACKGROUND_GIF, findMemberBySlug, toMemberSlug } from './data/members'
import './App.css'
import './styles/scroll-fix.css'

const DEFAULT_USER_ID = '462342010330677258'
const VIDEO_BACKGROUND = '/background.mp4'
const DISPLAY_SONG_VIDEO_ID = 'U4mADkt6o-M'
const DISPLAY_SONG_START_SECONDS = 0
const DISPLAY_SONG_VOLUME = 50
const DISPLAY_SONG_PAUSED_STORAGE_KEY = 'global-display-song-paused'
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

function App() {
  const [socket, setSocket] = useState(null)
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncMotion = () => setReducedMotion(media.matches)
    syncMotion()
    media.addEventListener('change', syncMotion)
    return () => media.removeEventListener('change', syncMotion)
  }, [])
  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [pathname, setPathname] = useState(window.location.pathname)
  const [displaySongPlaying, setDisplaySongPlaying] = useState(false)
  const [displaySongVolume, setDisplaySongVolume] = useState(DISPLAY_SONG_VOLUME)
  const [displayDockHidden, setDisplayDockHidden] = useState(false)
  const [isGalleryVideoPlaying, setIsGalleryVideoPlaying] = useState(false)
  const [displaySongManuallyPaused, setDisplaySongManuallyPaused] = useState(() => {
    try {
      return window.localStorage.getItem(DISPLAY_SONG_PAUSED_STORAGE_KEY) === 'true'
    } catch {
      return false
    }
  })
  const displaySongPlayerRef = useRef(null)

  const safelyControlDisplayPlayer = (action) => {
    const player = displaySongPlayerRef.current

    if (!player) {
      return
    }

    try {
      action(player)
    } catch (controlError) {
      console.warn('Display player control skipped:', controlError)
    }
  }

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname)
    window.addEventListener('popstate', onPopState)

    if (window.location.pathname === '/') {
      window.history.replaceState({}, '', '/')
      setPathname('/')
    }

    return () => {
      window.removeEventListener('popstate', onPopState)
    }
  }, [])

  const navigate = (to) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to)
      setPathname(to)
    }
  }

  const currentUserId = import.meta.env.VITE_MONITORED_USER_ID || DEFAULT_USER_ID

  useEffect(() => {
    // The API that records visits also broadcasts them on the same server.
    const wsUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    const newSocket = io(wsUrl, {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 10000
    })

    newSocket.on('connect', () => {
      console.log('Connected to WebSocket')
      newSocket.emit('subscribe', {
        userId: currentUserId,
        updateTypes: ['all']
      })
      setLoading(false)
    })

    newSocket.on('connect_error', (connectError) => {
      console.error('WebSocket connect error:', connectError)
      setLoading(false)
    })

    newSocket.on('userUpdate', (data) => {
      console.log('User update:', data)
      if (data?.id === currentUserId) {
        setUserData(data)
      }
      setError(null)
    })

    newSocket.on('disconnect', (reason) => {
      console.log('Disconnected from WebSocket:', reason)
    })

    newSocket.on('error', (err) => {
      console.error('WebSocket error:', err)
      setError(typeof err === 'string' ? err : err?.message || 'Connection error')
    })

    setSocket(newSocket)

    return () => newSocket.close()
  }, [])

  // Fetch initial user data
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
        const response = await fetch(`${apiUrl}/user/${currentUserId}`)
        if (!response.ok) throw new Error('Failed to fetch user data')
        const data = await response.json()
        setUserData(data)
      } catch (err) {
        console.error('Error fetching user data:', err)
        setError(err.message)
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [currentUserId])

  const pageProps = {
    loading,
    error,
    userData,
    onNavigate: navigate,
    currentPath: pathname,
    userId: currentUserId,
    socket,
    onGalleryVideoPlayingChange: setIsGalleryVideoPlaying
  }

  const normalizedPath = pathname !== '/' && pathname.endsWith('/') ? pathname.slice(0, -1) : pathname
  const lowerPath = normalizedPath.toLowerCase()
  const isGalleryPath = lowerPath.startsWith('/gallery')

  const isHomePath = lowerPath === '/'

  useEffect(() => {
    if (isHomePath) {
      document.body.style.overflow = 'hidden'
      document.documentElement.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
      document.documentElement.style.overflow = ''
    }
  }, [isHomePath])
  const isMemberDetailPath = lowerPath.startsWith('/members/')
  const nestedMemberSlug = isMemberDetailPath ? lowerPath.slice('/members/'.length).trim() : ''
  const selectedMemberFromNestedPath = nestedMemberSlug ? findMemberBySlug(nestedMemberSlug) : null

  const isTopLevelMemberAlias = !isMemberDetailPath && !['/', '/gallery', '/members'].includes(lowerPath)
  const topLevelMemberSlug = isTopLevelMemberAlias ? lowerPath.slice(1) : ''
  const selectedMemberFromAliasPath = topLevelMemberSlug ? findMemberBySlug(topLevelMemberSlug) : null

  const selectedMember = selectedMemberFromNestedPath || selectedMemberFromAliasPath
  const fallbackMemberForNestedPath =
    isMemberDetailPath && nestedMemberSlug
      ? {
        name: nestedMemberSlug,
        title: 'Brother',
        role: 'grid',
        userId: null
      }
      : null
  const memberForDetailPage = selectedMember || fallbackMemberForNestedPath
  const shouldShowMemberDetailPage = Boolean(memberForDetailPage)
  const isImmersivePath = shouldShowMemberDetailPage

  useEffect(() => {
    if (!isGalleryPath) {
      setIsGalleryVideoPlaying(false)
    }
  }, [isGalleryPath])

  useEffect(() => {
    try {
      window.localStorage.setItem(DISPLAY_SONG_PAUSED_STORAGE_KEY, String(displaySongManuallyPaused))
    } catch {
      // Ignore storage write errors
    }
  }, [displaySongManuallyPaused])

  useEffect(() => {
    let cancelled = false

    const shouldPauseDisplaySong = isImmersivePath || isGalleryVideoPlaying

    if (shouldPauseDisplaySong) {
      safelyControlDisplayPlayer((player) => {
        player.pauseVideo?.()
      })
      setDisplaySongPlaying(false)

      return () => {
        cancelled = true
      }
    }

    loadYouTubeApi().then((YT) => {
      if (cancelled) {
        return
      }

      if (!displaySongPlayerRef.current) {
        displaySongPlayerRef.current = new YT.Player('global-display-youtube-player', {
          videoId: DISPLAY_SONG_VIDEO_ID,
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
              event.target.setVolume(displaySongVolume)
              event.target.seekTo(DISPLAY_SONG_START_SECONDS, true)

              if (!displaySongManuallyPaused) {
                event.target.playVideo()
              }
            },
            onStateChange: (event) => {
              if (event.data === YT.PlayerState.PLAYING) {
                setDisplaySongPlaying(true)
              }

              if (event.data === YT.PlayerState.PAUSED) {
                setDisplaySongPlaying(false)
              }
              
              if (event.data === YT.PlayerState.ENDED) {
                setDisplaySongPlaying(false)
                event.target.seekTo(DISPLAY_SONG_START_SECONDS, true)
                if (!displaySongManuallyPaused) {
                  event.target.playVideo()
                }
              }
            }
          }
        })
        return
      }

      safelyControlDisplayPlayer((player) => {
        player.setVolume?.(displaySongVolume)

        if (!displaySongManuallyPaused) {
          player.playVideo?.()
        } else {
          player.pauseVideo?.()
        }
      })
      setDisplaySongPlaying(!displaySongManuallyPaused)
    })

    return () => {
      cancelled = true
    }
  }, [isImmersivePath, isGalleryVideoPlaying, displaySongVolume, displaySongManuallyPaused])

  useEffect(() => {
    return () => {
      if (displaySongPlayerRef.current) {
        displaySongPlayerRef.current.destroy()
        displaySongPlayerRef.current = null
      }
    }
  }, [])

  const toggleDisplaySong = () => {
    if (!displaySongPlayerRef.current || !window.YT?.PlayerState) {
      return
    }

    let state = null
    safelyControlDisplayPlayer((player) => {
      state = player.getPlayerState?.()
    })

    if (state === window.YT.PlayerState.PLAYING) {
      safelyControlDisplayPlayer((player) => {
        player.pauseVideo?.()
      })
      setDisplaySongPlaying(false)
      setDisplaySongManuallyPaused(true)
      return
    }

    let currentTime = 0
    safelyControlDisplayPlayer((player) => {
      currentTime = player.getCurrentTime?.() || 0
    })

    if (currentTime < DISPLAY_SONG_START_SECONDS) {
      safelyControlDisplayPlayer((player) => {
        player.seekTo?.(DISPLAY_SONG_START_SECONDS, true)
      })
    }

    safelyControlDisplayPlayer((player) => {
      player.playVideo?.()
    })
    setDisplaySongPlaying(true)
    setDisplaySongManuallyPaused(false)
  }

  const handleDisplaySongVolumeChange = (event) => {
    const nextVolume = Number(event.target.value)
    setDisplaySongVolume(nextVolume)

    safelyControlDisplayPlayer((player) => {
      player.setVolume?.(nextVolume)
    })
  }

  return (
    <div className="app">
      {isHomePath && <img className="enzo-page-background" src={DEFAULT_BACKGROUND_GIF} alt="" />}
      {!isHomePath && !reducedMotion && !isImmersivePath && (
        <video className="background-video" autoPlay muted loop playsInline preload="auto" aria-hidden="true">
          <source src={VIDEO_BACKGROUND} type="video/mp4" />
        </video>
      )}
      <div className={`background-overlay ${isImmersivePath ? 'hidden' : ''}`} aria-hidden="true" />

      {!isImmersivePath && <TopNav currentPath={normalizedPath} onNavigate={navigate} />}

      {shouldShowMemberDetailPage ? (
        <MemberPage key={normalizedPath} {...pageProps} member={memberForDetailPage} />
      ) : lowerPath.startsWith('/gallery') ? (
        <GalleryPage {...pageProps} />
      ) : normalizedPath === '/' ? (
        <HomePage {...pageProps} />
      ) : (
        <MembersPage {...pageProps} />
      )}

      {!isImmersivePath ? (
        <div className="display-song-dock-shell">
          <button
            type="button"
            className={`display-song-hide-btn ${displayDockHidden ? 'hidden' : ''}`}
            onClick={() => setDisplayDockHidden((prev) => !prev)}
            aria-label={displayDockHidden ? 'Show display song dock' : 'Hide display song dock'}
            title={displayDockHidden ? 'Show' : 'Hide'}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              {displayDockHidden ? (
                <path d="M15 6l-6 6 6 6" />
              ) : (
                <path d="M9 6l6 6-6 6" />
              )}
            </svg>
          </button>

          <div className={`enzo-music-dock global-display-music-dock ${displayDockHidden ? 'hidden' : ''}`}>
            <img
              className="enzo-music-cover"
              src={`https://i.ytimg.com/vi/${DISPLAY_SONG_VIDEO_ID}/hqdefault.jpg`}
              alt="Display track cover"
            />
            <div className="enzo-music-meta">
              <p className="enzo-music-source">YouTube</p>
              <p className="enzo-music-title">Now Playing</p>
            </div>
            <button
              type="button"
              className={`enzo-music-toggle ${displaySongPlaying ? 'is-playing' : 'is-paused'}`}
              onClick={toggleDisplaySong}
            >
              <span className="sr-only">{displaySongPlaying ? 'Pause' : 'Play'}</span>
              {displaySongPlaying ? (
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
                className="enzo-volume-slider"
                type="range"
                min="0"
                max="100"
                value={displaySongVolume}
                onChange={handleDisplaySongVolumeChange}
              />
            </div>
          </div>
        </div>
      ) : null}

      <div id="global-display-youtube-player" className="enzo-youtube-host" aria-hidden="true" />

      <p className="developed-credit">DEVELOPED BY ENZO</p>
    </div>
  )
}

export default App
