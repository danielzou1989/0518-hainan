import { existsSync, readdirSync, rmSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const removeTargets = [
  'node_modules/@next/swc-darwin-arm64',
  'node_modules/@next/swc-darwin-x64',
  'node_modules/@next/swc-linux-arm64-gnu',
  'node_modules/@next/swc-linux-arm64-musl',
  'node_modules/@next/swc-linux-x64-gnu',
  'node_modules/@next/swc-linux-x64-musl',
  'node_modules/@next/swc-win32-arm64-msvc',
  'node_modules/@next/swc-win32-x64-msvc',
  'apps/portal/node_modules/@next/swc-darwin-arm64',
  'apps/portal/node_modules/@next/swc-darwin-x64',
  'apps/portal/node_modules/@next/swc-linux-arm64-gnu',
  'apps/portal/node_modules/@next/swc-linux-arm64-musl',
  'apps/portal/node_modules/@next/swc-linux-x64-gnu',
  'apps/portal/node_modules/@next/swc-linux-x64-musl',
  'apps/portal/node_modules/@next/swc-win32-arm64-msvc',
  'apps/portal/node_modules/@next/swc-win32-x64-msvc',
  'apps/portal/.next/cache',
  '.next/cache',
];

let removed = 0;

for (const target of removeTargets) {
  const absolutePath = join(root, target);
  if (existsSync(absolutePath)) {
    rmSync(absolutePath, { recursive: true, force: true });
    removed += 1;
  }
}

function findLargeFiles(directory, results = []) {
  if (!existsSync(directory)) {
    return results;
  }

  for (const entry of readdirSync(directory)) {
    const absolutePath = join(directory, entry);
    const stats = statSync(absolutePath);
    if (stats.isDirectory()) {
      findLargeFiles(absolutePath, results);
    } else if (stats.size > 25 * 1024 * 1024) {
      results.push(absolutePath);
    }
  }

  return results;
}

const largeFiles = [
  ...findLargeFiles(join(root, 'apps/portal/node_modules/@next')),
  ...findLargeFiles(join(root, 'node_modules/@next')),
];

if (largeFiles.length > 0) {
  for (const file of largeFiles) {
    rmSync(file, { force: true });
    removed += 1;
  }
}

console.log(`Pruned ${removed} deploy-only artifacts.`);
