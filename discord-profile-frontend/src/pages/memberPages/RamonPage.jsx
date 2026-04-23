import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function RamonPage(props) {
  const member = findMemberBySlug(toMemberSlug('Ramon'))
  return <MemberPage {...props} member={member} />
}

export default RamonPage
