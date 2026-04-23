import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function SymbianPage(props) {
  const member = findMemberBySlug(toMemberSlug('Symbian'))
  return <MemberPage {...props} member={member} />
}

export default SymbianPage
