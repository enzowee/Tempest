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
    const imageUrl = topActivity.albumArt || topActivity.largeImageUrl || null

    return {
      typeLabel,
      title: name,
      detail: extra,
      imageUrl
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

function Profile({ data, onClick, variant = 'default', subtitle = '', socialLinks = [], viewCount = null, viewsUnavailable = false }) {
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

  return (
    <div
      className={`profile-card profile-card-${variant}${onClick ? ' profile-card-clickable' : ''}`}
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
          {customStatusText ? (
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
            <div className="profile-activity-card" aria-live="polite">
              <p className="profile-activity-card-label">{activity.typeLabel}</p>
              <div className="profile-activity-card-body">
                <img
                  src={activity.imageUrl || '/playing-activity.gif'}
                  alt=""
                  className="profile-activity-card-img"
                  aria-hidden="true"
                />
                <div className="profile-activity-card-meta">
                  <p className="profile-activity-card-title" title={activity.title}>{activity.title}</p>
                  {activity.detail ? (
                    <p className="profile-activity-card-detail" title={activity.detail}>{activity.detail}</p>
                  ) : null}
                </div>
              </div>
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
        <span className="profile-views-chip" role="status" aria-atomic="true">
          <span className="sr-only">{viewCount === null && !viewsUnavailable ? 'Loading profile views' : 'Profile views '}</span>
          <svg className="profile-views-eye" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 5C6.4 5 2.1 8.5 1 12c1.1 3.5 5.4 7 11 7s9.9-3.5 11-7c-1.1-3.5-5.4-7-11-7zm0 11.2a4.2 4.2 0 1 1 0-8.4 4.2 4.2 0 0 1 0 8.4zm0-2a2.2 2.2 0 1 0 0-4.4 2.2 2.2 0 0 0 0 4.4z" />
          </svg>
          <span className="profile-views-count">{viewCount ?? (viewsUnavailable ? 'Unavailable' : '…')}</span>
        </span>
      ) : null}

    </div>
  )
}

export default Profile
