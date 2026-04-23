import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function KeishiPage(props) {
  const member = findMemberBySlug(toMemberSlug('Keishi'))
  return <MemberPage {...props} member={member} />
}

export default KeishiPage
