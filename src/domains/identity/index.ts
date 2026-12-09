// identity public surface (domains.md › Public interfaces; F-001). Other areas reach identity only through this file
// (EN-3).
export type { Profile, Session, SignInError } from './model/index.ts';
export { validateCode, validateEmail } from './model/index.ts';
export { identityData, type IdentityData } from './data/index.ts';
export { AccountScreen, SignInScreen } from './ui/index.ts';
