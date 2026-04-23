import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function YujinPage(props) {
  const member = findMemberBySlug(toMemberSlug('Yujin'))
  return <MemberPage {...props} member={member} />
}

export default YujinPage
