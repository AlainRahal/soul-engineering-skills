import test from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { generateSkillTemplate, parseSkillDocument, parseSkillFrontmatter, validateAllSkills } from '../src/index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillsRoot = path.resolve(here, '..', 'skills');
const rootCli = path.resolve(here, '..', 'cli.js');

test('parseSkillDocument validates frontmatter and hierarchical Markdown sections', () => {
  const ok = parseSkillDocument(
    '---\nname: sample-skill\ndescription: Deterministic enterprise validation skill.\n---\n\n# Sample Skill\n\n## Verification Gate\n1. Verify deterministic invariants before cutover.'
  );
  assert.equal(ok.valid, true);
  assert.equal(ok.name, 'sample-skill');
  assert.equal(ok.sections.length, 1);

  const missingSection = parseSkillFrontmatter(
    '---\nname: sample-skill\ndescription: Deterministic enterprise validation skill.\n---\n\n# Sample Only\n\nNo subsections provided here at all.'
  );
  assert.equal(missingSection.valid, false);
});

test('parseSkillDocument ignores headings inside fenced code blocks', () => {
  const withCode = [
    '---',
    'name: fenced-skill',
    'description: Validates code fences without false heading matches.',
    '---',
    '',
    '# Fenced Skill',
    '',
    '## Real Section',
    '```markdown',
    '## Empty Code Heading',
    '```',
    'Operational step.'
  ].join('\n');

  const parsed = parseSkillDocument(withCode);
  assert.equal(parsed.valid, true);
  assert.equal(parsed.sections.length, 1);
  assert.equal(parsed.sections[0].title, 'Real Section');
});

test('validateAllSkills confirms all 7 repository skills pass schema, AST, and naming checks', () => {
  const report = validateAllSkills(skillsRoot);
  assert.equal(report.total, 7);
  assert.equal(report.allValid, true);
  assert.deepEqual(report.invalid, []);
});

test('CLI root entrypoint runs validate cleanly', () => {
  const out = execFileSync(process.execPath, [rootCli, 'validate'], { encoding: 'utf8' });
  const parsed = JSON.parse(out);
  assert.equal(parsed.total, 7);
  assert.equal(parsed.allValid, true);
});


test('cross-skill validation enforces unique names and descriptions across all skills', () => {
  const report = validateAllSkills(skillsRoot);
  const names = new Set();
  const descriptions = new Set();
  for (const skill of report.skills) {
    assert.equal(names.has(skill.name), false, `Duplicate skill name: ${skill.name}`);
    assert.equal(descriptions.has(skill.description), false, `Duplicate description: ${skill.name}`);
    assert.ok(skill.description.length >= 25, `Description too short: ${skill.name}`);
    names.add(skill.name);
    descriptions.add(skill.description);
  }
});


test('generateSkillTemplate produces valid SKILL.md output and rejects invalid names', () => {
  const tpl = generateSkillTemplate({
    name: 'bgp-rpki-validation',
    description: 'Validate BGP origin authentication using RPKI ROA tables before cutover.'
  });
  const parsed = parseSkillDocument(tpl);
  assert.equal(parsed.valid, true);
  assert.equal(parsed.name, 'bgp-rpki-validation');
  assert.equal(parsed.sections.length, 3);

  assert.throws(() => generateSkillTemplate({ name: 'Bad Name!', description: 'Valid description length here.' }), RangeError);
  assert.throws(() => generateSkillTemplate({ name: 'ok-name', description: 'Too short' }), RangeError);
});

test('CLI root entrypoint scaffolds valid SKILL.md templates', () => {
  const out = execFileSync(
    process.execPath,
    [rootCli, 'scaffold', 'ospf-bfd-triage', 'Verify OSPF neighbor adjacency and BFD timer alignment before failover.'],
    { encoding: 'utf8' }
  );
  const parsed = parseSkillDocument(out);
  assert.equal(parsed.valid, true);
  assert.equal(parsed.name, 'ospf-bfd-triage');
});
