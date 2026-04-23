import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function ZedPage(props) {
  const member = findMemberBySlug(toMemberSlug('Zed'))
  return <MemberPage {...props} member={member} />
}

export default ZedPage
