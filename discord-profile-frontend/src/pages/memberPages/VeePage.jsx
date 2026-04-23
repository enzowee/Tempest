import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function VeePage(props) {
  const member = findMemberBySlug(toMemberSlug('Vee'))
  return <MemberPage {...props} member={member} />
}

export default VeePage
