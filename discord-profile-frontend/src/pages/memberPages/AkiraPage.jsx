import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function AkiraPage(props) {
  const member = findMemberBySlug(toMemberSlug('Akira'))
  return <MemberPage {...props} member={member} />
}

export default AkiraPage
