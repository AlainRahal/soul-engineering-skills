import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { listSkills, validateAllSkills } from './index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const skillsRoot = path.resolve(here, '..', 'skills');
const [, , cmd = 'list'] = process.argv;

if (cmd === 'validate') {
  const report = validateAllSkills(skillsRoot);
  console.log(JSON.stringify(report, null, 2));
  if (!report.allValid) process.exit(1);
} else {
  const skills = listSkills(skillsRoot).map(({ name, description, valid }) => ({
    name,
    valid,
    description
  }));
  console.log(JSON.stringify(skills, null, 2));
}
