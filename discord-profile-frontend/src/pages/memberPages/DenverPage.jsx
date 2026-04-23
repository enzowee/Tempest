import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function DenverPage(props) {
  const member = findMemberBySlug(toMemberSlug('Denver'))
  return <MemberPage {...props} member={member} />
}

export default DenverPage
