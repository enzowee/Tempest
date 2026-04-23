import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function JajaPage(props) {
  const member = findMemberBySlug(toMemberSlug('Jaja'))
  return <MemberPage {...props} member={member} />
}

export default JajaPage
