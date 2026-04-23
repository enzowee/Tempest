import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function SaiPage(props) {
  const member = findMemberBySlug(toMemberSlug('Sai'))
  return <MemberPage {...props} member={member} />
}

export default SaiPage
