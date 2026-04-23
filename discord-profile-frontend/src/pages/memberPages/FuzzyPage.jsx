import MemberPage from '../MemberPage'
import { findMemberBySlug, toMemberSlug } from '../../data/members'

function FuzzyPage(props) {
  const member = findMemberBySlug(toMemberSlug('Fuzzy'))
  return <MemberPage {...props} member={member} />
}

export default FuzzyPage
