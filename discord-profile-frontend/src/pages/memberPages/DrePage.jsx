import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function DrePage(props) {
  const member = findMemberBySlug(toMemberSlug('Dre'))
  return <MemberPage {...props} member={member} />
}

export default DrePage
