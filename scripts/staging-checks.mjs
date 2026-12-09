#!/usr/bin/env node
// Staging checks for the deploy pipeline (WP-080; ADR-019, FM-12, D-715). Run inside a job of the GitHub environment
// `staging` (or `production`), which supplies the settings named in `docs/flow-06/environments-and-operations.md` §2.
// No value is ever printed: only setting names and outcomes (QG-12, QG-05).
//   settings <build|migrate>  fail closed with the owner action to do when a setting is missing (OA-01, OA-02, OA-03)
//   health                    the backend answers before migrations and S6; a network error or a 5xx answer fails
//                             with "staging paused or unreachable" (FM-12), exit 3, not a test failure
//   t205 [level]              T-205: the rehearsal from the production migration level; vacuous pass with the
//                             recorded reason while no production project exists (D-715)
import { pathToFileURL } from 'node:url';

/** The environment settings each step needs (environments-and-operations.md §2). */
export const SETTINGS = {
  build: [
    { name: 'VITE_BACKEND_URL', kind: 'variable', url: true },
    { name: 'VITE_BACKEND_PUBLISHABLE_KEY', kind: 'variable' },
  ],
  migrate: [
    { name: 'VITE_BACKEND_URL', kind: 'variable', url: true },
    { name: 'RITM_DB_URL', kind: 'secret' },
  ],
};

/** env + step → list of problems (names only, never values). */
export function settingProblems(env, step) {
  const wanted = SETTINGS[step];
  if (!wanted) return [`unknown step "${step}" (build or migrate)`];
  const problems = [];
  for (const { name, kind, url } of wanted) {
    const value = (env[name] ?? '').trim();
    if (!value) problems.push(`${kind} ${name} is not set in this GitHub environment`);
    else if (url && !/^https:\/\/[^\s/]+/.test(value)) problems.push(`${kind} ${name} is not an https URL`);
  }
  return problems;
}

/** A fetch outcome → { ok, message }. Any HTTP answer below 500 means the project answers. */
export function classifyHealth(outcome) {
  if (outcome.error) return { ok: false, message: `staging paused or unreachable: ${outcome.error} (FM-12)` };
  if (outcome.status >= 500)
    return { ok: false, message: `staging paused or unreachable: HTTP ${outcome.status} (FM-12)` };
  return { ok: true, message: `backend answers (HTTP ${outcome.status})` };
}

/** T-205 outcome for a production migration level (a migration version, or empty when no production exists). */
export function t205(productionLevel) {
  if (!productionLevel)
    return {
      pass: true,
      message:
        'T-205 vacuous pass: no production project exists yet, so there is no production level to rehearse from (D-715)',
    };
  return {
    pass: false,
    message: `T-205 not built: rehearsal from production level ${productionLevel} needs WP-090 (G-104)`,
  };
}

async function health(env) {
  const base = env.VITE_BACKEND_URL.replace(/\/+$/, '');
  try {
    // The REST root the client SDK itself calls (`rest/v1`), with the public key in the `apikey` header as the SDK
    // sends it; the answer body is not read.
    const res = await fetch(`${base}/rest/v1/`, {
      headers: { apikey: env.VITE_BACKEND_PUBLISHABLE_KEY ?? '' },
      signal: AbortSignal.timeout(20_000),
    });
    return classifyHealth({ status: res.status });
  } catch (error) {
    return classifyHealth({ error: error.name === 'TimeoutError' ? 'no answer in 20 s' : 'network error' });
  }
}

async function main() {
  const [command, arg] = process.argv.slice(2);
  const env = process.env;
  if (command === 'settings') {
    const problems = settingProblems(env, arg);
    if (problems.length) {
      for (const p of problems) console.error(`::error::${p}`);
      console.error(
        'environment not configured: create the GitHub environment (OA-03) and store its settings (OA-02) after the provider project exists (OA-01); names in docs/flow-06/environments-and-operations.md §2',
      );
      process.exit(2);
    }
    console.log(`settings for ${arg}: ${SETTINGS[arg].map((s) => s.name).join(', ')} present`);
    return;
  }
  if (command === 'health') {
    const problems = settingProblems(env, 'build').filter((p) => p.includes('VITE_BACKEND_URL'));
    if (problems.length) {
      console.error(`::error::${problems.join('; ')}`);
      process.exit(2);
    }
    const result = await health(env);
    if (!result.ok) {
      console.error(`::error::${result.message}; resume the staging project (OD-1 staging plan, FM-12)`);
      process.exit(3);
    }
    console.log(result.message);
    return;
  }
  if (command === 't205') {
    const result = t205((arg ?? '').trim());
    (result.pass ? console.log : console.error)(result.message);
    if (!result.pass) process.exit(1);
    return;
  }
  console.error('usage: node scripts/staging-checks.mjs settings <build|migrate> | health | t205 [production level]');
  process.exit(2);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) await main();
