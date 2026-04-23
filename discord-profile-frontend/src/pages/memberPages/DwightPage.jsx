import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function DwightPage(props) {
  const member = findMemberBySlug(toMemberSlug('Dwight'))
  return <MemberPage {...props} member={member} />
}

export default DwightPage
