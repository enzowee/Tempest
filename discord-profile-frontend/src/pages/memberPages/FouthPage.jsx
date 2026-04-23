import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function FouthPage(props) {
  const member = findMemberBySlug(toMemberSlug('Fouth'))
  return <MemberPage {...props} member={member} />
}

export default FouthPage
