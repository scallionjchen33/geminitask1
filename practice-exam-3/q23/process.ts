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
  // TODO
  return [];
}
