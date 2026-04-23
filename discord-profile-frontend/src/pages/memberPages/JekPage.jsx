import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function JekPage(props) {
  const member = findMemberBySlug(toMemberSlug('Jek'))
  return <MemberPage {...props} member={member} />
}

export default JekPage
