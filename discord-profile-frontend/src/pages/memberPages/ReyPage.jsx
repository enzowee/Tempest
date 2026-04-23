import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function ReyPage(props) {
  const member = findMemberBySlug(toMemberSlug('Rey'))
  return <MemberPage {...props} member={member} />
}

export default ReyPage
