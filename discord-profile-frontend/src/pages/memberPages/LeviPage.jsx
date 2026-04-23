import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function LeviPage(props) {
  const member = findMemberBySlug(toMemberSlug('Levi'))
  return <MemberPage {...props} member={member} />
}

export default LeviPage
