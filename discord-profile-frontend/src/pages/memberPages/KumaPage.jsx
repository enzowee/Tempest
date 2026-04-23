import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function KumaPage(props) {
  const member = findMemberBySlug(toMemberSlug('Kuma'))
  return <MemberPage {...props} member={member} />
}

export default KumaPage
