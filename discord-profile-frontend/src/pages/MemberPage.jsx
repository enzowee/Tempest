import { useEffect, useMemo, useRef, useState } from 'react'
import Profile from '../components/Profile'
import { DEFAULT_BACKGROUND_GIF, getMemberPreferences, toMemberSlug } from '../data/members'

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

const createPlaceholderUserData = (member) => ({
  id: member.userId || null,
  displayName: member.name,
  username: member.name,
  avatarUrl: null,
  avatarDecorationUrl: null,
  status: 'offline'
})

const getMemberPreferenceStorageKey = (slug) => `member-page-preferences:${slug}`
const canEditMemberPreferences = import.meta.env.VITE_ENABLE_MEMBER_PREFERENCE_EDITOR === 'true'
const FALLBACK_MEMBER_PREFERENCES = {
  backgroundGifUrl: '',
  youtubeVideoId: '',
  musicStartSeconds: 0,
  socialLinks: []
}

const extractYouTubeVideoId = (input = '') => {
  const value = input.trim()

  if (!value) {
    return ''
  }

  if (!value.includes('http')) {
    return value
  }

  try {
    const parsed = new URL(value)

    if (parsed.hostname.includes('youtu.be')) {
      return parsed.pathname.replace('/', '').trim()
    }

    if (parsed.hostname.includes('youtube.com')) {
      const watchId = parsed.searchParams.get('v')

      if (watchId) {
        return watchId.trim()
      }

      if (parsed.pathname.startsWith('/shorts/')) {
        return parsed.pathname.replace('/shorts/', '').split('/')[0].trim()
      }
    }
  } catch {
    return value
  }

  return value
}

function MemberPage({ userData, member, currentPath, onNavigate, socket }) {
  const [entered, setEntered] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [volume, setVolume] = useState(50)
  const [memberLiveData, setMemberLiveData] = useState(null)
  const [memberLoading, setMemberLoading] = useState(false)
  const [memberError, setMemberError] = useState(null)
  const [pagePreferences, setPagePreferences] = useState(null)
  const [preferenceNotice, setPreferenceNotice] = useState('')
  const [viewCount, setViewCount] = useState(null)
  const [viewsUnavailable, setViewsUnavailable] = useState(false)
  const visitStarted = useRef(false)
  const playerRef = useRef(null)

  const safelyControlMemberPlayer = (action) => {
    const player = playerRef.current

    if (!player) {
      return
    }

    try {
      action(player)
    } catch (controlError) {
      console.warn('Member player control skipped:', controlError)
    }
  }

  const memberSlug = member ? toMemberSlug(member.name) : ''
  const basePreferences = useMemo(() => getMemberPreferences(memberSlug), [memberSlug])
  const activePreferences = {
    ...FALLBACK_MEMBER_PREFERENCES,
    ...basePreferences,
    ...(pagePreferences || {})
  }
  const shouldRenderMusic = Boolean(activePreferences.youtubeVideoId)
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'

  const safeStorageGet = (key) => {
    try {
      return window.localStorage.getItem(key)
    } catch {
      return null
    }
  }

  const safeStorageSet = (key, value) => {
    try {
      window.localStorage.setItem(key, value)
    } catch {
      // Ignore storage write errors
    }
  }

  const safeStorageRemove = (key) => {
    try {
      window.localStorage.removeItem(key)
    } catch {
      // Ignore storage remove errors
    }
  }

  useEffect(() => {
    if (!canEditMemberPreferences) {
      setPagePreferences(basePreferences)
      return
    }

    if (!memberSlug) {
      return
    }

    const key = getMemberPreferenceStorageKey(memberSlug)
    const storedRaw = safeStorageGet(key)

    if (!storedRaw) {
      setPagePreferences(basePreferences)
      return
    }

    try {
      const parsed = JSON.parse(storedRaw)
      setPagePreferences({
        ...basePreferences,
        ...parsed
      })
    } catch {
      setPagePreferences(basePreferences)
    }
  }, [memberSlug, basePreferences])

  const enterProfile = async () => {
    setEntered(true)
    // Each profile route mounts a fresh MemberPage. Reopening the gate or
    // reconnecting the socket must not record this same visit twice.
    if (!memberSlug || visitStarted.current) return
    visitStarted.current = true
    try {
      const response = await fetch(`${apiUrl}/views/${memberSlug}/increment`, {
        method: 'POST',
        signal: AbortSignal.timeout(15000)
      })
      if (!response.ok) throw new Error('Visit failed')
      const { slug, count } = await response.json()
      if (slug !== memberSlug || !Number.isSafeInteger(count) || count < 0) {
        throw new Error('Invalid view count')
      }
      setViewCount(previous => Math.max(previous ?? 0, count))
    } catch {
      // Never retry a write with an uncertain outcome. A live snapshot can recover it.
      setViewsUnavailable(true)
    }
  }

  useEffect(() => {
    if (!entered || !memberSlug || !socket) return

    let active = true
    const endpoint = `${apiUrl}/views/${memberSlug}`
    const update = (data) => {
      if (active && data?.slug === memberSlug && Number.isSafeInteger(data.count) && data.count >= 0) {
        // A delayed snapshot or POST response can arrive after a newer event.
        setViewCount(previous => Math.max(previous ?? 0, data.count))
      }
    }

    const refresh = async () => {
      if (!active) return
      try {
        const response = await fetch(endpoint, { cache: 'no-store' })
        if (response.ok) update(await response.json())
      } catch (error) {
        console.warn('Could not refresh profile views', error)
      }
    }

    const watch = () => {
      // Read after joining so visits during connection setup are included.
      socket.emit('watchViews', memberSlug, refresh)
    }

    socket?.on('viewCount', update)
    socket?.on('connect', watch)
    if (socket?.connected) watch()

    return () => {
      active = false
      socket?.off('connect', watch)
      socket?.off('viewCount', update)
      if (socket?.connected) socket.emit('unwatchViews', memberSlug)
    }
  }, [entered, memberSlug, apiUrl, socket])

  useEffect(() => {
    setEntered(false)
    setIsPlaying(false)

    if (playerRef.current) {
      safelyControlMemberPlayer((player) => {
        player.pauseVideo?.()
        player.seekTo?.(activePreferences.musicStartSeconds, true)
      })
    }
  }, [currentPath, activePreferences.musicStartSeconds])

  useEffect(() => {
    setMemberError(null)

    if (!member?.userId || userData?.status || memberLiveData) {
      setMemberLoading(false)
      return
    }

    const controller = new AbortController()
    setMemberLoading(true)

    fetch(`${apiUrl}/user/${member.userId}`, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Failed to fetch member data')
        }

        return response.json()
      })
      .then((data) => {
        if (controller.signal.aborted) return
        setMemberLiveData(current => current ?? data)
        setMemberError(null)
      })
      .catch((fetchError) => {
        if (!controller.signal.aborted) setMemberError(fetchError.message)
      })
      .finally(() => {
        if (!controller.signal.aborted) setMemberLoading(false)
      })
    return () => controller.abort()
  }, [member?.userId, apiUrl, userData?.status, memberLiveData])

  useEffect(() => {
    if (!socket || !member?.userId) {
      return undefined
    }

    const subscribe = () => socket.emit('subscribe', {
      userId: member.userId,
      updateTypes: ['all']
    })

    const onMemberUpdate = (data) => {
      if (data?.id === member.userId) {
        setMemberLiveData(data)
        setMemberError(null)
      }
    }

    socket.on('userUpdate', onMemberUpdate)
    socket.on('connect', subscribe)
    if (socket.connected) subscribe()

    return () => {
      socket.off('connect', subscribe)
      socket.off('userUpdate', onMemberUpdate)
      if (socket.connected) socket.emit('unsubscribe')
    }
  }, [socket, member?.userId])

  useEffect(() => {
    if (playerRef.current) {
      playerRef.current.destroy()
      playerRef.current = null
    }
  }, [memberSlug])

  useEffect(() => {
    let cancelled = false

    if (!entered || !shouldRenderMusic) {
      return () => {
        cancelled = true
      }
    }

    loadYouTubeApi().then((YT) => {
      if (cancelled) {
        return
      }

      const hostId = `member-youtube-player-${memberSlug}`

      if (!playerRef.current) {
        playerRef.current = new YT.Player(hostId, {
          videoId: activePreferences.youtubeVideoId,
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
              event.target.seekTo(activePreferences.musicStartSeconds, true)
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
                event.target.seekTo(activePreferences.musicStartSeconds, true)
                event.target.playVideo()
              }
            }
          }
        })
        return
      }

      safelyControlMemberPlayer((player) => {
        player.setVolume?.(volume)
        player.playVideo?.()
      })
      setIsPlaying(true)
    })

    return () => {
      cancelled = true
    }
  }, [entered, activePreferences.musicStartSeconds, activePreferences.youtubeVideoId, shouldRenderMusic, memberSlug])

  useEffect(() => {
    return () => {
      if (playerRef.current) {
        playerRef.current.destroy()
        playerRef.current = null
      }
    }
  }, [])

  const profileData = useMemo(() => {
    if (!member) {
      return null
    }

    if (memberLiveData && member.userId && memberLiveData.id === member.userId) {
      return memberLiveData
    }

    if (userData && member.userId && userData.id === member.userId) {
      return { ...createPlaceholderUserData(member), ...userData }
    }

    return createPlaceholderUserData(member)
  }, [member, userData, memberLiveData])

  const toggleMusic = () => {
    if (!playerRef.current || !window.YT?.PlayerState) {
      return
    }

    const state = playerRef.current.getPlayerState()

    if (state === window.YT.PlayerState.PLAYING) {
      safelyControlMemberPlayer((player) => {
        player.pauseVideo?.()
      })
      setIsPlaying(false)
      return
    }

    let currentTime = 0
    safelyControlMemberPlayer((player) => {
      currentTime = player.getCurrentTime?.() || 0
    })

    if (currentTime < activePreferences.musicStartSeconds) {
      safelyControlMemberPlayer((player) => {
        player.seekTo?.(activePreferences.musicStartSeconds, true)
      })
    }

    safelyControlMemberPlayer((player) => {
      player.playVideo?.()
    })
    setIsPlaying(true)
  }

  const handleVolumeChange = (event) => {
    const nextVolume = Number(event.target.value)
    setVolume(nextVolume)

    safelyControlMemberPlayer((player) => {
      player.setVolume?.(nextVolume)
    })
  }

  const handlePreferenceChange = (field, value) => {
    if (!canEditMemberPreferences) {
      return
    }

    setPreferenceNotice('')
    setPagePreferences((previous) => ({
      ...(previous || basePreferences),
      [field]: value
    }))
  }

  const handleSavePreferences = () => {
    if (!canEditMemberPreferences) {
      return
    }

    if (!memberSlug) {
      return
    }

    const normalizedVideoId = extractYouTubeVideoId(pagePreferences?.youtubeVideoId || '')
    const nextPreferences = {
      ...(pagePreferences || basePreferences),
      youtubeVideoId: normalizedVideoId
    }

    setPagePreferences(nextPreferences)
    safeStorageSet(getMemberPreferenceStorageKey(memberSlug), JSON.stringify(nextPreferences))
    setPreferenceNotice('Saved')
  }

  const handleResetPreferences = () => {
    if (!canEditMemberPreferences) {
      return
    }

    if (!memberSlug) {
      return
    }

    safeStorageRemove(getMemberPreferenceStorageKey(memberSlug))
    setPagePreferences(basePreferences)
    setPreferenceNotice('Reset')
  }

  if (!member) {
    return (
      <main className="page-shell">
        <div className="error">Member page not found</div>
      </main>
    )
  }

  const background = (
    <img
      className="enzo-page-background"
      src={activePreferences.backgroundGifUrl || DEFAULT_BACKGROUND_GIF}
      alt=""
      onError={({ currentTarget }) => {
        if (currentTarget.getAttribute('src') !== DEFAULT_BACKGROUND_GIF) {
          currentTarget.src = DEFAULT_BACKGROUND_GIF
        }
      }}
    />
  )

  if (!entered) {
    return (
      <>
        {background}
        <main className="page-shell enzo-entry-shell">
          <div className="enzo-entry-overlay" aria-hidden="true" />
          <button type="button" className="member-entry-gate enzo-entry-gate" onClick={enterProfile}>
            <span className="member-entry-kicker">click to enter...</span>
          </button>
        </main>
      </>
    )
  }

  return (
    <>
      {background}
      <div className="enzo-page-overlay" aria-hidden="true" />
      <button type="button" className="enzo-back-btn" onClick={() => onNavigate('/members')}>
        <span aria-hidden="true">←</span>
        Back
      </button>

      {canEditMemberPreferences ? (
        <aside className="member-preferences-panel" aria-label="Member preferences">
          <p className="member-preferences-title">Page Preferences</p>

          <label className="member-preferences-label" htmlFor="member-gif-url">
            Preferred GIF URL
          </label>
          <input
            id="member-gif-url"
            className="member-preferences-input"
            type="url"
            value={pagePreferences?.backgroundGifUrl || ''}
            onChange={(event) => handlePreferenceChange('backgroundGifUrl', event.target.value)}
            placeholder="https://...gif"
          />

          <label className="member-preferences-label" htmlFor="member-youtube-id">
            Preferred Song (YouTube ID or URL)
          </label>
          <input
            id="member-youtube-id"
            className="member-preferences-input"
            type="text"
            value={pagePreferences?.youtubeVideoId || ''}
            onChange={(event) => handlePreferenceChange('youtubeVideoId', event.target.value)}
            placeholder="34Pl2DTuwoQ or https://youtube.com/watch?v=..."
          />

          <div className="member-preferences-actions">
            <button type="button" className="member-preferences-btn" onClick={handleSavePreferences}>
              Save
            </button>
            <button type="button" className="member-preferences-btn ghost" onClick={handleResetPreferences}>
              Reset
            </button>
            {preferenceNotice ? <span className="member-preferences-notice">{preferenceNotice}</span> : null}
          </div>
        </aside>
      ) : null}

      <main className="page-shell">
        <Profile
          data={profileData}
          variant="enzo"
          socialLinks={activePreferences.socialLinks}
          viewCount={viewCount}
          viewsUnavailable={viewsUnavailable && viewCount === null}
        />
        {memberLoading && !userData ? <p className="member-inline-note">Loading live member data...</p> : null}
        {memberError ? <p className="member-inline-note">Live data unavailable for this member right now.</p> : null}
      </main>

      {shouldRenderMusic ? (
        <div className="enzo-music-dock">
          <img
            className="enzo-music-cover"
            src={`https://i.ytimg.com/vi/${activePreferences.youtubeVideoId}/hqdefault.jpg`}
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
              className="enzo-volume-slider"
              type="range"
              min="0"
              max="100"
              value={volume}
              onChange={handleVolumeChange}
            />
          </div>
          <div id={`member-youtube-player-${memberSlug}`} className="enzo-youtube-host" aria-hidden="true" />
        </div>
      ) : null}
    </>
  )
}

export default MemberPage
