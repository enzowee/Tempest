import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function HaruPage(props) {
  const member = findMemberBySlug(toMemberSlug('Haru'))
  return <MemberPage {...props} member={member} />
}

export default HaruPage
