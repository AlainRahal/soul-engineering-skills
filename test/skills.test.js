import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseSkillFrontmatter, validateAllSkills } from '../src/index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillsRoot = path.resolve(here, '..', 'skills');

test('parseSkillFrontmatter validates valid SKILL.md metadata and rejects malformed input', () => {
  const ok = parseSkillFrontmatter('---\nname: sample-skill\ndescription: Deterministic enterprise validation skill.\n---\n\n# Sample\n\nDetailed operational steps here for verification.');
  assert.equal(ok.valid, true);
  assert.equal(ok.name, 'sample-skill');

  const bad = parseSkillFrontmatter('# Missing frontmatter');
  assert.equal(bad.valid, false);
});

test('validateAllSkills confirms all 5 repository skills pass schema and naming checks', () => {
  const report = validateAllSkills(skillsRoot);
  assert.equal(report.total, 5);
  assert.equal(report.allValid, true);
  assert.deepEqual(report.invalid, []);
});
