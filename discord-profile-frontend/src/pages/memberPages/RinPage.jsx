import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function RinPage(props) {
  const member = findMemberBySlug(toMemberSlug('Rin'))
  return <MemberPage {...props} member={member} />
}

export default RinPage
