import { validateMember, MemberProfile } from './validate';

export interface Approval {
  memberId: string | null;
  approved: boolean;
  reason: string;
}

/**
 * Calls validateMember on every profile and catches any error.
 * Returns one Approval per profile, in the same order.
 */
export function processMembers(members: MemberProfile[]): Approval[] {
  let result: Approval[] = [];
  for (const member of members) {
    try {
      let res = validateMember(member);
      result.push({memberId: member.memberId as string, approved: true, reason: res})
    } catch (error) {
      result.push({memberId: member.memberId ?? null, approved: false, reason: error as string})
    }
  }
  return result;
}
