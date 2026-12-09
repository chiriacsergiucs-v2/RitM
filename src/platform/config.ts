// Public build settings (ADR-015, ADR-021). Only values that are safe in the bundle live here: the backend URL and
// publishable key arrive with WP-025; no secret is ever a VITE_ variable (T-177 scans src/ and dist/).
export const config = {
  /** The path the app is served under, e.g. '/RitM/' (ADR-018). */
  basePath: import.meta.env.BASE_URL,
  /** The commit this build was made from (CI sets VITE_BUILD_SHA); shown to the update check (D-428). */
  buildSha: import.meta.env.VITE_BUILD_SHA ?? 'dev',
  production: import.meta.env.PROD,
} as const;
