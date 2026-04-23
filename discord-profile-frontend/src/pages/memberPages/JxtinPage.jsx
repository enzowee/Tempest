import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function JxtinPage(props) {
  const member = findMemberBySlug(toMemberSlug('Jxtin'))
  return <MemberPage {...props} member={member} />
}

export default JxtinPage
