import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function WeiPage(props) {
  const member = findMemberBySlug(toMemberSlug('Wei'))
  return <MemberPage {...props} member={member} />
}

export default WeiPage
