import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function ZukiyaPage(props) {
  const member = findMemberBySlug(toMemberSlug('Zukiya'))
  return <MemberPage {...props} member={member} />
}

export default ZukiyaPage
