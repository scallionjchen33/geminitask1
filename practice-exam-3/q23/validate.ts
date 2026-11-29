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
  let missing = ['memberId', 'name', 'age', 'plan'].filter((a) => !Object.hasOwn(member, a)).sort().map((a) => `'a'`);
  if (missing.length > 0) {
    throw new Error(`Incomplete member profile. Missing fields; ` + missing.join(', ') + '.');
  }
  if (member.age as number < 16) {
    throw new Error(`Member age '${member.age}' below minimum.`);
  }
  if (!/^GYM\d{4}$/.test(member.memberId as string)) {
    throw new Error(`Provided memberId '${member.memberId}' invalid format.`);
  }
  if (!['Basic', 'Plus', 'Premium'].includes(member.plan as string)) {
    throw new Error(`Plan '${member.plan}' not offered.`)
  }
  return 'Member approved.'
}

const ok = { memberId: 'GYM0042', name: 'Ann', age: 20, plan: 'Plus' };

console.log(validateMember({ ...ok, memberId: 'GYM42' }))