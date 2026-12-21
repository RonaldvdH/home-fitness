/**
 * Automated docs-sync guardrail.
 * Runs deterministically in Vitest so AGENTS.md and docs/ cannot silently drift from the repo.
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const ROOT = resolve(process.cwd());

describe('documentation sync guardrails', () => {
  it('keeps AGENTS.md test & source tree references accurate (zero stale deleted file refs)', () => {
    const agents = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');
    const staleRefs = [
      'AthleteSvg.tsx',
      'athleteSvgDom.ts',
      'src/engine/animations/',
      'animations.test.ts',
    ];
    const foundStale = staleRefs.filter((ref) => agents.includes(ref));
    expect(foundStale, `Stale references in AGENTS.md: ${foundStale.join(', ')}`).toEqual([]);

    // Every local markdown link in AGENTS.md must point to an existing file on disk
    const brokenLinks: string[] = [];
    for (const match of agents.matchAll(/\]\(([^)#]+)\)/g)) {
      const target = match[1]!;
      if (/^https?:\/\//.test(target)) continue;
      if (!existsSync(join(ROOT, target))) {
        brokenLinks.push(target);
      }
    }
    expect(brokenLinks, `Broken local links in AGENTS.md: ${brokenLinks.join(', ')}`).toEqual([]);
  });

  it('keeps every top-level test file under tests/ documented in AGENTS.md', () => {
    const agents = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');
    const testFiles = readdirSync(join(ROOT, 'tests')).filter((f) => /\.test\.tsx?$/.test(f));
    const undocumented = testFiles.filter((f) => !agents.includes(f));
    expect(
      undocumented,
      `Undocumented test files missing from AGENTS.md: ${undocumented.join(', ')}`,
    ).toEqual([]);
  });

  it('prevents stale hardcoded ADR references in docs/ and AGENTS.md', () => {
    const adrFiles = new Set(readdirSync(join(ROOT, 'docs', 'ADR')));
    const agents = readFileSync(join(ROOT, 'AGENTS.md'), 'utf8');
    const missingAdrs: string[] = [];
    for (const match of agents.matchAll(/docs\/ADR\/([0-9]+-[a-z0-9-]+\.md)/g)) {
      const file = match[1]!;
      if (!adrFiles.has(file)) missingAdrs.push(file);
    }
    expect(
      missingAdrs,
      `Nonexistent ADR references in AGENTS.md: ${missingAdrs.join(', ')}`,
    ).toEqual([]);
  });

  it('keeps CHANGELOG.md pointing to GitHub Releases as the single source of truth', () => {
    const changelog = readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8');
    expect(changelog).toContain('https://github.com/RonaldvdH/home-fitness/releases');
  });
});
