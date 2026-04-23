import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function PaynePage(props) {
  const member = findMemberBySlug(toMemberSlug('Payne'))
  return <MemberPage {...props} member={member} />
}

export default PaynePage
