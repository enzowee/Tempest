import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function YugiPage(props) {
  const member = findMemberBySlug(toMemberSlug('Yugi'))
  return <MemberPage {...props} member={member} />
}

export default YugiPage
