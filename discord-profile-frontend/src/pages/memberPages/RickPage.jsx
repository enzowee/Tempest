import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function RickPage(props) {
  const member = findMemberBySlug(toMemberSlug('Rick'))
  return <MemberPage {...props} member={member} />
}

export default RickPage
