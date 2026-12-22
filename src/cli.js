import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { generateSkillTemplate, listSkills, validateAllSkills } from './index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillsRoot = path.resolve(here, '..', 'skills');
const [, , cmd = 'list', ...args] = process.argv;

if (cmd === '--help' || cmd === '-h' || cmd === 'help') {
  console.log(`soul-skills — Composable SKILL.md Playbook Registry & AST Validator

Usage:
  soul-skills list                            List all validated SKILL.md modules
  soul-skills validate                        Run strict frontmatter & Markdown AST validation
  soul-skills scaffold <name> <description>   Emit a validated SKILL.md template to stdout`);
} else if (cmd === 'scaffold') {
  const [name, ...descParts] = args;
  const description = descParts.join(' ');
  console.log(generateSkillTemplate({ name, description }));
} else if (cmd === 'validate') {
  const report = validateAllSkills(skillsRoot);
  console.log(JSON.stringify(report, null, 2));
  if (!report.allValid) process.exit(1);
} else {
  const skills = listSkills(skillsRoot).map(({ name, valid, sectionCount, description }) => ({
    name,
    valid,
    sectionCount,
    description
  }));
  console.log(JSON.stringify(skills, null, 2));
}
