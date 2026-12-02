///////////////////////////////////////////////////////////////////////////////
// Types
///////////////////////////////////////////////////////////////////////////////

export interface Link {
  code: string;
  url: string;
  owner: string;
  clicks: number;
}

export interface ErrorObject {
  error: string;
  message: string;
}

export interface LinkSummary {
  code: string;
  url: string;
  clicks: number;
}

// TODO: add any additional interfaces here!

///////////////////////////////////////////////////////////////////////////////
// Data and helpers (done for you)
///////////////////////////////////////////////////////////////////////////////

let links: Link[] = [];
let nextLinkId = 1;

const err = (error: string, message: string): ErrorObject => ({ error, message });

// An owner is any non-empty string. The server passes undefined if the `owner` header is missing.
const isValidOwner = (owner: unknown): boolean => typeof owner === 'string' && owner !== '';

// A URL must start with http:// or https:// and contain no spaces
const isValidUrl = (url: unknown): boolean => typeof url === 'string' && /^https?:\/\/\S+$/.test(url);

// An alias is 3 to 20 characters: lowercase letters, digits and hyphens
const isValidAlias = (alias: unknown): boolean => typeof alias === 'string' && /^[a-z0-9-]{3,20}$/.test(alias);

const findLink = (code: string): Link | undefined => links.find(l => l.code === code);

// Makes a code like 'l1', 'l2' ... skipping any that are already used by an alias
const generateCode = (): string => {
  let code = `l${nextLinkId++}`;
  while (findLink(code)) {
    code = `l${nextLinkId++}`;
  }
  return code;
};

///////////////////////////////////////////////////////////////////////////////
// Functions
///////////////////////////////////////////////////////////////////////////////

export function clear(): Record<string, never> {
  links = [];
  nextLinkId = 1;
  return {};
}

/**
 * Creates a short link. If `alias` is given it becomes the code, otherwise generateCode() makes one.
 * New links start with 0 clicks.
 * Errors (in this order): INVALID_OWNER, INVALID_URL, INVALID_ALIAS (an alias was given - even an empty
 * one - but it is not valid), ALIAS_TAKEN (a link with that code already exists)
 */
export function createLink(owner: string | undefined, url: string, alias?: string): { code: string } | ErrorObject {
  if (!isValidOwner(owner)) {
    return err('INVALID_OWNER', 'owner is missing or empty');
  }
  if (!isValidUrl(url)) {
    return err('INVALID_URL', 'url must start with http:// or https://');
  }
  if (alias !== undefined && !isValidAlias(alias)) {
    return err('INVALID_ALIAS', 'alias must be 3-20 lowercase letters, digits or hyphens');
  }
  if (alias !== undefined && findLink(alias)) {
    return err('ALIAS_TAKEN', 'That alias is already in use');
  }

  const link: Link = { code: alias ?? generateCode(), url, owner: owner as string, clicks: 0 };
  links.push(link);
  return { code: link.code };
}

/**
 * Follows a link: counts one more click and returns the URL and the new number of clicks.
 * Errors: LINK_NOT_FOUND
 */
export function getLink(code: string): { url: string, clicks: number } | ErrorObject {
  const link = findLink(code);
  if (!link) {
    return err('LINK_NOT_FOUND', 'Link does not exist');
  }
  link.clicks += 1;
  return { url: link.url, clicks: link.clicks };
}

/**
 * Deletes a link. Only the owner who created it can delete it.
 * Errors (in this order): INVALID_OWNER, LINK_NOT_FOUND, FORBIDDEN (the link belongs to someone else)
 */
export function deleteLink(owner: string | undefined, code: string): Record<string, never> | ErrorObject {
  if (!isValidOwner(owner)) {
    return err('INVALID_OWNER', 'owner is missing or empty');
  }
  const link = findLink(code);
  if (!link) {
    return err('LINK_NOT_FOUND', 'Link does not exist');
  }
  if (link.owner !== owner) {
    return err('FORBIDDEN', 'Only the owner can delete a link');
  }
  links = links.filter(l => l.code !== code);
  return {};
}

/**
 * Lists the links owned by `owner`. `sort` is 'code' (A-Z, the default) or 'clicks' (most clicks first,
 * then code A-Z). Looking at this list does NOT count as a click.
 * Errors (in this order): INVALID_OWNER, INVALID_SORT (given but not 'code' or 'clicks')
 */
export function listLinks(owner: string | undefined, sort?: string): { links: LinkSummary[] } | ErrorObject {
  if (!isValidOwner(owner)) {
    return err('INVALID_OWNER', 'owner is missing or empty');
  }
  if (sort !== undefined && sort !== 'code' && sort !== 'clicks') {
    return err('INVALID_SORT', "sort must be 'code' or 'clicks'");
  }

  const mine = links
    .filter(l => l.owner === owner)
    .map(l => ({ code: l.code, url: l.url, clicks: l.clicks }));

  if (sort === 'clicks') {
    mine.sort((a, b) => b.clicks - a.clicks || a.code.localeCompare(b.code));
  } else {
    mine.sort((a, b) => a.code.localeCompare(b.code));
  }
  return { links: mine };
}
