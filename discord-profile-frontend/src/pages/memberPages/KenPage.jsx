import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function KenPage(props) {
  const member = findMemberBySlug(toMemberSlug('Ken'))
  return <MemberPage {...props} member={member} />
}

export default KenPage
