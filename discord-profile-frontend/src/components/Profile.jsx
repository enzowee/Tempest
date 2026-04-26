import { useEffect, useMemo, useState } from 'react'
import './Profile.css'

const ACTIVITY_TYPE_LABELS = {
  0: 'Playing',
  1: 'Streaming',
  2: 'Listening to',
  3: 'Watching',
  4: 'Custom',
  5: 'Competing in'
}

const toReadableActivity = (data) => {
  if (!data) {
    return null
  }

  const activities = Array.isArray(data.activities) ? data.activities : []

  if (activities.length > 0) {
    const rankedActivities = [...activities].sort((first, second) => {
      const score = (activity) => {
        if (activity?.name === 'Spotify' || activity?.type === 2) return 4
        if (activity?.type === 0) return 3
        if (activity?.type === 1 || activity?.type === 3) return 2
        return 1
      }

      return score(second) - score(first)
    })

    const topActivity = rankedActivities[0]
    const typeLabel = topActivity.typeName || ACTIVITY_TYPE_LABELS[topActivity.type] || 'Active'
    const name = topActivity.song || topActivity.details || topActivity.name || ''
    const extra = topActivity.artist || topActivity.state || topActivity.album || ''
    const imageUrl = topActivity.albumArt || topActivity.largeImageUrl || topActivity.smallImageUrl || null
    const startedAt = Number(topActivity?.timestamps?.start || 0) || null

    const primaryText =
      topActivity.type === 0
        ? (topActivity.name || name || typeLabel)
        : (name || topActivity.name || typeLabel)

    const detailText = topActivity.type === 0 ? '' : extra

    return {
      title: name ? `${typeLabel} - ${name}` : typeLabel,
      detail: extra,
      typeLabel,
      primaryText,
      detailText,
      type: topActivity.type,
      startedAt,
      imageUrl,
      imageAlt: topActivity.largeImageText || topActivity.smallImageText || topActivity.name || typeLabel
    }
  }

  return null
}

const toReadableCustomStatus = (data) => {
  if (!data?.customStatus) {
    return null
  }

  const emojiText = data.customStatus?.emoji?.name || ''
  const statusText = data.customStatus?.state || ''
  const combined = [emojiText, statusText].filter(Boolean).join(' ')

  if (!combined) {
    return null
  }

  return combined
}

function Profile({ data, onClick, variant = 'default', subtitle = '', socialLinks = [], viewCount = null }) {
  if (!data) {
    return <div className="profile-empty">No user data</div>
  }

  const username = data.displayName || data.username || 'Unknown user'
  const usernameHandle = data.username
    ? (data.username.startsWith('@') ? data.username : `@${data.username}`)
    : username
  const status = data.status || 'offline'
  const avatarUrl = data.avatarUrl
  const avatarDecorationUrl = data.avatarDecorationUrl
  const statusLabel = status === 'offline' ? 'invisible' : status
  const showStatusLine = variant === 'enzo'
  const activity = toReadableActivity(data)
  const customStatusText = toReadableCustomStatus(data)
  const shouldShowCustomStatusCloud = Boolean(customStatusText) && !activity
  const shouldShowListeningAlbum = Boolean(activity?.imageUrl) && activity?.type === 2
  const [activityNow, setActivityNow] = useState(Date.now())

  const shouldMarqueeTitle = Boolean(activity?.primaryText && activity.primaryText.length > 26)
  const shouldMarqueeDetail = Boolean(activity?.detailText && activity.detailText.length > 34)

  useEffect(() => {
    if (!(activity?.type === 0 && activity?.startedAt)) {
      return undefined
    }

    setActivityNow(Date.now())
    const timerId = window.setInterval(() => {
      setActivityNow(Date.now())
    }, 1000)

    return () => {
      window.clearInterval(timerId)
    }
  }, [activity?.type, activity?.startedAt])

  const activityElapsedLabel = useMemo(() => {
    if (!(activity?.type === 0 && activity?.startedAt)) {
      return ''
    }

    const elapsedSeconds = Math.max(0, Math.floor((activityNow - activity.startedAt) / 1000))
    const hours = Math.floor(elapsedSeconds / 3600)
    const minutes = Math.floor((elapsedSeconds % 3600) / 60)
    const seconds = elapsedSeconds % 60

    if (hours > 0) {
      return `${String(hours)}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    }

    return `${String(minutes)}:${String(seconds).padStart(2, '0')}`
  }, [activity?.type, activity?.startedAt, activityNow])

  const renderActivityTypeIcon = (type) => {
    if (type === 0) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.5 8C5 8 3 10 3 12.5S5 17 7.5 17c1.3 0 2.45-.55 3.25-1.42h2.5C14.05 16.45 15.2 17 16.5 17 19 17 21 15 21 12.5S19 8 16.5 8c-1.3 0-2.45.55-3.25 1.42h-2.5A4.48 4.48 0 0 0 7.5 8zm-1.75 3h1.5V9.5h1.5V11h1.5v1.5h-1.5V14h-1.5v-1.5h-1.5V11zm10 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm2.5-1a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
        </svg>
      )
    }

    if (type === 2) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M10 18a3 3 0 1 1-2-2.82V6.8L19 4v9a3 3 0 1 1-2-2.82V6.7L10 8.2V18z" />
        </svg>
      )
    }

    if (type === 1) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M4 6h16a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-6l-4 3v-3H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" />
        </svg>
      )
    }

    if (type === 3) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 4.5v5l4-2.5-4-2.5z" />
        </svg>
      )
    }

    if (type === 5) {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7 3h10v4h3v4a8 8 0 0 1-6 7.75V21h3v2H7v-2h3v-2.25A8 8 0 0 1 4 11V7h3V3zm-1 6v2a6 6 0 0 0 12 0V9h-2v2H8V9H6z" />
        </svg>
      )
    }

    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M7 7h10a4 4 0 0 1 4 4v2a4 4 0 0 1-4 4h-1l-2.4 2.4a1 1 0 0 1-1.7-.7V17h-4a4 4 0 0 1-4-4v-2a4 4 0 0 1 4-4zm1.5 4.5h2v2h-2v-2zm5 0h2v2h-2v-2z" />
      </svg>
    )
  }

  const renderSocialIcon = (icon = '') => {
    const normalized = icon.toLowerCase()

    if (normalized === 'youtube') {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M23 12s0-3.5-.45-5.2a3 3 0 0 0-2.1-2.1C18.75 4.25 12 4.25 12 4.25s-6.75 0-8.45.45a3 3 0 0 0-2.1 2.1C1 8.5 1 12 1 12s0 3.5.45 5.2a3 3 0 0 0 2.1 2.1c1.7.45 8.45.45 8.45.45s6.75 0 8.45-.45a3 3 0 0 0 2.1-2.1C23 15.5 23 12 23 12z" />
          <path d="M10 15.25V8.75L15.5 12 10 15.25z" fill="currentColor" className="enzo-social-link-cutout" />
        </svg>
      )
    }

    if (normalized === 'tiktok') {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M16.75 2c.3 2.2 1.55 3.55 3.75 3.85v3.05a7.5 7.5 0 0 1-3.8-1.15V14.6a6.6 6.6 0 1 1-6.6-6.6c.35 0 .7.03 1.05.1v3.25a3.6 3.6 0 1 0 2.55 3.45V2h3.05z" />
        </svg>
      )
    }

    if (normalized === 'instagram') {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M7.5 2h9A5.5 5.5 0 0 1 22 7.5v9a5.5 5.5 0 0 1-5.5 5.5h-9A5.5 5.5 0 0 1 2 16.5v-9A5.5 5.5 0 0 1 7.5 2zm0 2A3.5 3.5 0 0 0 4 7.5v9A3.5 3.5 0 0 0 7.5 20h9a3.5 3.5 0 0 0 3.5-3.5v-9A3.5 3.5 0 0 0 16.5 4h-9z" />
          <path d="M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z" />
          <circle cx="17.5" cy="6.5" r="1.2" />
        </svg>
      )
    }

    if (normalized === 'spotify') {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm4.62 14.55a.8.8 0 0 1-1.1.26 8.9 8.9 0 0 0-8.2-.75.8.8 0 1 1-.57-1.5 10.5 10.5 0 0 1 9.67.88.8.8 0 0 1 .2 1.11zm1.56-2.38a1 1 0 0 1-1.37.32 10.95 10.95 0 0 0-10.04-.9 1 1 0 1 1-.75-1.85 12.9 12.9 0 0 1 11.84 1.05 1 1 0 0 1 .32 1.38zm.14-2.48A13.1 13.1 0 0 0 6.1 10.6a1.2 1.2 0 0 1-.9-2.23 15.5 15.5 0 0 1 14.39 1.28 1.2 1.2 0 1 1-1.27 2.04z" />
        </svg>
      )
    }

    if (normalized === 'github') {
      return (
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M12 2A10 10 0 0 0 8.84 21.5c.5.09.68-.22.68-.48v-1.68c-2.78.6-3.37-1.18-3.37-1.18a2.66 2.66 0 0 0-1.11-1.47c-.9-.62.07-.61.07-.61a2.1 2.1 0 0 1 1.53 1.03 2.14 2.14 0 0 0 2.93.84 2.14 2.14 0 0 1 .64-1.34c-2.22-.25-4.56-1.11-4.56-4.93a3.86 3.86 0 0 1 1.03-2.68 3.58 3.58 0 0 1 .1-2.64s.84-.27 2.75 1.02a9.46 9.46 0 0 1 5 0c1.9-1.29 2.74-1.02 2.74-1.02a3.58 3.58 0 0 1 .1 2.64 3.86 3.86 0 0 1 1.03 2.68c0 3.83-2.35 4.68-4.58 4.93a2.4 2.4 0 0 1 .69 1.87v2.78c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
        </svg>
      )
    }

    // Fallback icon for unknown social types.
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm6.6 9h-2.2a13.4 13.4 0 0 0-1.1-4 8.06 8.06 0 0 1 3.3 4zM12 4.2c1 1.2 1.8 3.1 2.2 5.8H9.8c.4-2.7 1.2-4.6 2.2-5.8zM8.7 7a13.4 13.4 0 0 0-1.1 4H5.4a8.06 8.06 0 0 1 3.3-4zM5.4 13h2.2a13.4 13.4 0 0 0 1.1 4 8.06 8.06 0 0 1-3.3-4zm6.6 6.8c-1-1.2-1.8-3.1-2.2-5.8h4.4c-.4 2.7-1.2 4.6-2.2 5.8zm3.3-2.8a13.4 13.4 0 0 0 1.1-4h2.2a8.06 8.06 0 0 1-3.3 4z" />
      </svg>
    )
  }

  const hasActivity = variant === 'enzo' && Boolean(activity)

  return (
    <div
      className={`profile-card profile-card-${variant}${onClick ? ' profile-card-clickable' : ''}${hasActivity ? ' has-activity' : ''}`}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={
        onClick
          ? (event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault()
                onClick()
              }
            }
          : undefined
      }
    >
      <div className="profile-header">
        <div className="avatar-wrap">
          {avatarDecorationUrl && (
            <img src={avatarDecorationUrl} alt="" className="avatar-decoration" aria-hidden="true" />
          )}
          <div className={`avatar-frame ${status}`}>
            {avatarUrl ? (
              <img src={avatarUrl} alt={username} className="avatar" />
            ) : (
              <div className="avatar avatar-fallback">{username.charAt(0).toUpperCase()}</div>
            )}
          </div>
          <span className={`presence-dot ${status}`} aria-label={statusLabel} title={statusLabel}>
            {/* Solid presence dots using CSS background color */}
          </span>
          {shouldShowCustomStatusCloud ? (
            <div className="profile-custom-status-cloud" aria-label={`Custom status ${customStatusText}`}>
              <span className="profile-custom-status-cloud-orb profile-custom-status-cloud-orb-a" aria-hidden="true" />
              <p className="profile-custom-status-text" aria-live="polite" title={customStatusText}>
                {customStatusText}
              </p>
            </div>
          ) : null}
        </div>
        <div className="user-info">
          <h2 className="username">{username}</h2>
          {subtitle ? <p className="profile-subtitle">{subtitle}</p> : null}
          {showStatusLine ? (
            <p className="profile-status-text">{usernameHandle}</p>
          ) : null}
          {variant === 'enzo' && activity ? (
            <div className="profile-activity-inline" aria-live="polite" title={activity.detail ? `${activity.title} - ${activity.detail}` : activity.title}>
              <p className="profile-activity-kicker">{activity.typeLabel}</p>
              <span className="profile-activity-icon-shell" aria-hidden="true">
                {shouldShowListeningAlbum ? (
                  <img
                    className="profile-activity-image"
                    src={activity.imageUrl}
                    alt=""
                    title={activity.imageAlt}
                    loading="lazy"
                  />
                ) : (
                  <span className="profile-activity-type-icon">{renderActivityTypeIcon(activity.type)}</span>
                )}
              </span>
              <span className="profile-activity-copy">
                {shouldMarqueeTitle ? (
                  <span className="profile-activity-title is-marquee">
                    <span>{activity.primaryText}</span>
                    <span aria-hidden="true">{activity.primaryText}</span>
                  </span>
                ) : (
                  <span className="profile-activity-title">{activity.primaryText}</span>
                )}
                {activityElapsedLabel ? (
                  <span className="profile-activity-elapsed">
                    <svg className="profile-activity-elapsed-icon" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7.5 8C5 8 3 10 3 12.5S5 17 7.5 17c1.3 0 2.45-.55 3.25-1.42h2.5C14.05 16.45 15.2 17 16.5 17 19 17 21 15 21 12.5S19 8 16.5 8c-1.3 0-2.45.55-3.25 1.42h-2.5A4.48 4.48 0 0 0 7.5 8zm-1.75 3h1.5V9.5h1.5V11h1.5v1.5h-1.5V14h-1.5v-1.5h-1.5V11zm10 0a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zm2.5-1a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5z" />
                    </svg>
                    {activityElapsedLabel}
                  </span>
                ) : activity.detailText ? (
                  shouldMarqueeDetail ? (
                    <span className="profile-activity-detail is-marquee is-marquee-slow">
                      <span>{activity.detailText}</span>
                      <span aria-hidden="true">{activity.detailText}</span>
                    </span>
                  ) : (
                    <span className="profile-activity-detail">{activity.detailText}</span>
                  )
                ) : null}
              </span>
            </div>
          ) : null}
          {socialLinks.length > 0 ? (
            <div className="enzo-social-links profile-social-links" aria-label="Social links">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={social.href.startsWith('http') ? 'noreferrer' : undefined}
                  className="enzo-social-link"
                  aria-label={social.label}
                  title={social.label}
                >
                  {renderSocialIcon(social.icon)}
                </a>
              ))}
            </div>
          ) : null}
        </div>
      </div>
      {variant === 'enzo' ? (
        <span className="profile-views-chip" title="Profile views" aria-label={`Profile views ${viewCount ?? 0}`}>
          <svg className="profile-views-eye" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5C6.4 5 2.1 8.5 1 12c1.1 3.5 5.4 7 11 7s9.9-3.5 11-7c-1.1-3.5-5.4-7-11-7zm0 11.2a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4zm0-2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z" />
          </svg>
          <span className="profile-views-count">{viewCount ?? 0}</span>
        </span>
      ) : null}

    </div>
  )
}

export default Profile
