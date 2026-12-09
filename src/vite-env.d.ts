/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_BUILD_SHA?: string;
  /** The backend URL, a public setting (ADR-015, WP-025). */
  readonly VITE_BACKEND_URL?: string;
  /** The backend's publishable (anonymous) key, a public setting; never a secret key (ADR-021, T-177). */
  readonly VITE_BACKEND_PUBLISHABLE_KEY?: string;
}
