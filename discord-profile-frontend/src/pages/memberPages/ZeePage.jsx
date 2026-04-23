import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function ZeePage(props) {
  const member = findMemberBySlug(toMemberSlug('Zee'))
  return <MemberPage {...props} member={member} />
}

export default ZeePage
