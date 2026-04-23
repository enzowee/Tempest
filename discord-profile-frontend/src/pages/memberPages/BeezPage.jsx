import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function BeezPage(props) {
  const member = findMemberBySlug(toMemberSlug('Beez'))
  return <MemberPage {...props} member={member} />
}

export default BeezPage
