import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function SolPage(props) {
  const member = findMemberBySlug(toMemberSlug('Sol'))
  return <MemberPage {...props} member={member} />
}

export default SolPage
