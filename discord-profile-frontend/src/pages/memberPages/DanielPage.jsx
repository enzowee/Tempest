import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function DanielPage(props) {
  const member = findMemberBySlug(toMemberSlug('Daniel'))
  return <MemberPage {...props} member={member} />
}

export default DanielPage
