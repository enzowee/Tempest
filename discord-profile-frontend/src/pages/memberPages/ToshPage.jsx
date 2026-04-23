import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function ToshPage(props) {
  const member = findMemberBySlug(toMemberSlug('Tosh'))
  return <MemberPage {...props} member={member} />
}

export default ToshPage
