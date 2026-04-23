import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function PopoPage(props) {
  const member = findMemberBySlug(toMemberSlug('Popo'))
  return <MemberPage {...props} member={member} />
}

export default PopoPage
