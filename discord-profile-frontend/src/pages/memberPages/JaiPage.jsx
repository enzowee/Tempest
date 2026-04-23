import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function JaiPage(props) {
  const member = findMemberBySlug(toMemberSlug('Jai'))
  return <MemberPage {...props} member={member} />
}

export default JaiPage
