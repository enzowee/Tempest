import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function DonPage(props) {
  const member = findMemberBySlug(toMemberSlug('Don'))
  return <MemberPage {...props} member={member} />
}

export default DonPage
