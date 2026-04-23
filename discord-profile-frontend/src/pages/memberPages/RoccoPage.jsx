import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function RoccoPage(props) {
  const member = findMemberBySlug(toMemberSlug('Rocco'))
  return <MemberPage {...props} member={member} />
}

export default RoccoPage
