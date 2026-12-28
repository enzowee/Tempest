import '../styles/MembersPage.css'
import { MEMBERS, toMemberSlug } from '../data/members'

function MembersPage({ memberDataById, onNavigate }) {
  const mainMembers = MEMBERS.filter(m => m.role === 'main')
  const gridMembers = MEMBERS.filter(m => m.role === 'grid')
  const getMemberPath = (member) => `/members/${toMemberSlug(member.name)}`
  const openMemberPage = (member) => {
    onNavigate(getMemberPath(member))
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
                <MemberAvatar member={member} memberDataById={memberDataById} />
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
                <MemberAvatar member={member} memberDataById={memberDataById} />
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

function MemberAvatar({ member, memberDataById }) {
  const { avatarUrl, avatarDecorationUrl } = memberDataById[member.userId] || {}
  const username = member.name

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
