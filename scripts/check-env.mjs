#!/usr/bin/env node
// Agent environment check (WP-011; RV4-016, D-714). Reports the Node major (24 required, .nvmrc), the backend
// provider CLI and whether a Docker daemon answers, then names the pre-pull-request step this machine can run:
// S0-S2 always; S3 SQL tests locally only where Docker runs, otherwise in CI only. Report only: exit 0, unless
// `--strict` is given and Node is not 24.
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const probe = (cmd, args) => {
  try {
    return execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 15000 }).trim();
  } catch {
    return null;
  }
};

const wanted = readFileSync('.nvmrc', 'utf8').trim();
const nodeMajor = process.versions.node.split('.')[0];
const nodeOk = nodeMajor === wanted;
const providerCli = probe('supabase', ['--version']);
const docker = probe('docker', ['info', '--format', '{{.ServerVersion}}']);

console.log(`node: ${process.versions.node} (${nodeOk ? 'ok' : `DEVIATION: .nvmrc wants ${wanted}`})`);
console.log(`provider CLI (supabase): ${providerCli ?? 'not installed'}`);
console.log(`docker daemon: ${docker ? `running (${docker})` : 'not available'}`);
console.log(
  docker && providerCli
    ? 'pre-PR step: S0, S1, S2 and the S3 SQL tests on the local stack'
    : 'pre-PR step: S0, S1, S2; S3 SQL tests run in CI only (D-714)',
);
if (process.argv.includes('--strict') && !nodeOk) process.exit(1);
