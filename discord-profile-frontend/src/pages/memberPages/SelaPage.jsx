import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function SelaPage(props) {
  const member = findMemberBySlug(toMemberSlug('Sela'))
  return <MemberPage {...props} member={member} />
}

export default SelaPage
