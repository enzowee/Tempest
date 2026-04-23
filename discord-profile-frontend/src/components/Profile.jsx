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

    return {
      title: name ? `${typeLabel} - ${name}` : typeLabel,
      detail: extra
    }
  }

  return null
}

function Profile({ data, onClick, variant = 'default', subtitle = '', socialLinks = [], viewCount = null }) {
  if (!data) {
    return <div className="profile-empty">No user data</div>
  }

  const username = data.displayName || data.username || 'Unknown user'
  const status = data.status || 'offline'
  const avatarUrl = data.avatarUrl
  const avatarDecorationUrl = data.avatarDecorationUrl
  const statusLabel = status === 'offline' ? 'invisible' : status
  const statusText =
    status === 'dnd'
      ? 'Do Not Disturb'
      : status === 'idle'
        ? 'Idle'
        : status === 'offline'
          ? 'Offline'
          : 'Online'
  const showStatusLine = variant === 'enzo'
  const activity = toReadableActivity(data)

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
          <div className="avatar-frame">
            {avatarUrl ? (
              <img src={avatarUrl} alt={username} className="avatar" />
            ) : (
              <div className="avatar avatar-fallback">{username.charAt(0).toUpperCase()}</div>
            )}
          </div>
          <span className={`presence-dot ${status}`} aria-label={statusLabel} title={statusLabel}>
            {status === 'online' && (
              <svg className="presence-icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="5.2" fill="#009999" />
              </svg>
            )}
            {status === 'idle' && (
              <svg className="presence-icon" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M10.9 2.1A6.5 6.5 0 1 0 10.9 13.9A5.2 5.2 0 1 1 10.9 2.1Z"
                  fill="#f0b232"
                />
              </svg>
            )}
            {status === 'dnd' && (
              <svg className="presence-icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="6.5" fill="#ed4245" />
                <rect x="4" y="7.25" width="8" height="1.5" rx="0.75" fill="#ffffff" />
              </svg>
            )}
            {status === 'offline' && (
              <svg className="presence-icon" viewBox="0 0 16 16" aria-hidden="true">
                <circle cx="8" cy="8" r="6.2" fill="transparent" stroke="#8e9297" strokeWidth="2" />
              </svg>
            )}
          </span>
        </div>
        <div className="user-info">
          <h2 className="username">{username}</h2>
          {subtitle ? <p className="profile-subtitle">{subtitle}</p> : null}
          {showStatusLine ? (
            <p className="profile-status-text">
              <span className={`status-bullet ${status}`} aria-hidden="true" />
              {statusText}
            </p>
          ) : null}
          {variant === 'enzo' && activity ? (
            <p className="profile-activity-inline" aria-live="polite" title={activity.detail || activity.title}>
              {activity.detail ? `${activity.title} - ${activity.detail}` : activity.title}
            </p>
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
                  {social.icon === 'youtube' ? (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M23 12s0-3.5-.45-5.2a3 3 0 0 0-2.1-2.1C18.75 4.25 12 4.25 12 4.25s-6.75 0-8.45.45a3 3 0 0 0-2.1 2.1C1 8.5 1 12 1 12s0 3.5.45 5.2a3 3 0 0 0 2.1 2.1c1.7.45 8.45.45 8.45.45s6.75 0 8.45-.45a3 3 0 0 0 2.1-2.1C23 15.5 23 12 23 12z" />
                      <path d="M10 15.25V8.75L15.5 12 10 15.25z" fill="currentColor" className="enzo-social-link-cutout" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M16.75 2c.3 2.2 1.55 3.55 3.75 3.85v3.05a7.5 7.5 0 0 1-3.8-1.15V14.6a6.6 6.6 0 1 1-6.6-6.6c.35 0 .7.03 1.05.1v3.25a3.6 3.6 0 1 0 2.55 3.45V2h3.05z" />
                    </svg>
                  )}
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
