import { useEffect, useState } from 'react'
import '../styles/MembersPage.css'
import { MEMBERS, toMemberSlug } from '../data/members'

// Helper function to create placeholder user data
const createPlaceholderUserData = (member) => ({
  displayName: member.name,
  username: member.name,
  avatarUrl: null, // Will be populated when userId is added and data is fetched
  avatarDecorationUrl: null, // Will be populated when userId is added and data is fetched
  status: 'offline'
})

function MembersPage({ loading, error, userData }) {
  const [memberDataById, setMemberDataById] = useState({})
  const mainMembers = MEMBERS.filter(m => m.role === 'main')
  const gridMembers = MEMBERS.filter(m => m.role === 'grid')
  const getMemberPath = (member) => `/members/${toMemberSlug(member.name)}`
  const openMemberPage = (member) => {
    window.location.assign(getMemberPath(member))
  }

  useEffect(() => {
    const memberIds = Array.from(new Set(MEMBERS.map((member) => member.userId).filter(Boolean)))

    if (memberIds.length === 0) {
      setMemberDataById({})
      return
    }

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000'
    let cancelled = false

    const fetchInBatches = async () => {
      const BATCH_SIZE = 5
      const BATCH_DELAY = 200
      const results = {}

      for (let i = 0; i < memberIds.length; i += BATCH_SIZE) {
        if (cancelled) return

        const batch = memberIds.slice(i, i + BATCH_SIZE)

        const batchResults = await Promise.allSettled(
          batch.map(async (id) => {
            const response = await fetch(`${apiUrl}/user/${id}`)
            if (!response.ok) throw new Error(`Failed to fetch member ${id}`)
            const data = await response.json()
            return [id, data]
          })
        )

        batchResults.forEach((result) => {
          if (result.status === 'fulfilled') {
            const [id, data] = result.value
            results[id] = data
          }
        })

        // Update state progressively so cards appear as they load
        if (!cancelled) {
          setMemberDataById((prev) => ({ ...prev, ...results }))
        }

        // Small delay between batches to avoid overwhelming the backend
        if (i + BATCH_SIZE < memberIds.length) {
          await new Promise((resolve) => setTimeout(resolve, BATCH_DELAY))
        }
      }
    }

    fetchInBatches()

    return () => {
      cancelled = true
    }
  }, [])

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
        <div className="loading">Loading members...</div>
      </main>
    )
  }

  return (
    <main className="members-page-shell">
      {/* Main 3 Cards */}
      <section className="members-main-section">
        <div className="members-main-cards">
          {mainMembers.map((member) => (
            <div
              key={member.name}
              className="member-card-wrapper main"
              onClick={() => openMemberPage(member)}
            >
              <div className="member-card member-card-profile">
                <MemberAvatar member={member} userData={userData} memberDataById={memberDataById} />
                <p className="member-name">{member.name}</p>
                <p className="member-title">{member.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Grid of All Remaining Members (5 per line) */}
      <section className="members-grid-section">
        <div className="members-grid">
          {gridMembers.map((member) => (
            <div
              key={member.name}
              className="member-card-wrapper grid"
              onClick={() => openMemberPage(member)}
            >
              <div className="member-card member-card-profile">
                <MemberAvatar member={member} userData={userData} memberDataById={memberDataById} />
                <p className="member-name">{member.name}</p>
                <p className="member-title">{member.title}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}

function MemberAvatar({ member, userData, memberDataById }) {
  // Use real userData if available and matches this member (e.g., for Enzo who is the monitored user)
  let userDataToUse = createPlaceholderUserData(member)

  if (member.userId && memberDataById?.[member.userId]) {
    userDataToUse = memberDataById[member.userId]
  }
  
  if (userData && member.userId === userData.id) {
    userDataToUse = userData
  }
  
  const username = userDataToUse.displayName || userDataToUse.username
  const avatarUrl = userDataToUse.avatarUrl
  const avatarDecorationUrl = userDataToUse.avatarDecorationUrl

  return (
    <div className="member-avatar-wrap">
      {avatarDecorationUrl && (
        <img src={avatarDecorationUrl} alt="" className="member-avatar-decoration" aria-hidden="true" />
      )}
      <div className="member-avatar-frame">
        {avatarUrl ? (
          <img src={avatarUrl} alt={username} className="member-avatar" />
        ) : (
          <div className="member-avatar member-avatar-fallback">{username.charAt(0).toUpperCase()}</div>
        )}
      </div>
    </div>
  )
}

export default MembersPage