export interface MemberProfile {
  memberId?: string;
  name?: string;
  age?: number;
  plan?: string;
}

/**
 * Validates one member profile.
 * Throws an Error with the EXACT message from the exam paper when a check fails.
 * Returns "Member approved." on success.
 */
export function validateMember(member: MemberProfile): string {
  // TODO
  throw new Error('Not implemented');
}
