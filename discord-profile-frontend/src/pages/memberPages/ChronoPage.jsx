import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function ChronoPage(props) {
  const member = findMemberBySlug(toMemberSlug('Chrono'))
  return <MemberPage {...props} member={member} />
}

export default ChronoPage
