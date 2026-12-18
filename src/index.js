import fs from 'node:fs';
import path from 'node:path';

/**
 * Parses YAML-like frontmatter (`name` and `description`) from a SKILL.md string.
 * @param {string} markdown
 */
export function parseSkillFrontmatter(markdown = '') {
  const match = String(markdown).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { valid: false, name: '', description: '', body: '' };
  }

  const headerLines = match[1].split(/\r?\n/);
  const fields = {};
  for (const line of headerLines) {
    const idx = line.indexOf(':');
    if (idx > 0) {
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim();
      fields[key] = val;
    }
  }

  const name = fields.name || '';
  const description = fields.description || '';
  const body = match[2].trim();
  const valid = /^[a-z0-9-]+$/.test(name) && description.length >= 20 && body.length >= 40;

  return { valid, name, description, body };
}

/**
 * Discovers and validates all SKILL.md modules inside a skills root directory.
 * @param {string} skillsRoot
 */
export function listSkills(skillsRoot) {
  const resolved = path.resolve(skillsRoot);
  if (!fs.existsSync(resolved)) {
    return [];
  }

  const entries = fs.readdirSync(resolved, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .sort((a, b) => a.name.localeCompare(b.name));

  return entries.map((dir) => {
    const skillPath = path.join(resolved, dir.name, 'SKILL.md');
    if (!fs.existsSync(skillPath)) {
      return { folder: dir.name, valid: false, name: dir.name, description: '', path: skillPath };
    }
    const raw = fs.readFileSync(skillPath, 'utf8');
    const parsed = parseSkillFrontmatter(raw);
    return {
      folder: dir.name,
      valid: parsed.valid && parsed.name === dir.name,
      name: parsed.name,
      description: parsed.description,
      path: skillPath
    };
  });
}

/**
 * Validates all skills in skillsRoot and returns a deterministic audit report.
 * @param {string} skillsRoot
 */
export function validateAllSkills(skillsRoot) {
  const skills = listSkills(skillsRoot);
  const invalid = skills.filter((s) => !s.valid).map((s) => s.folder);
  return {
    total: skills.length,
    allValid: skills.length > 0 && invalid.length === 0,
    invalid,
    skills
  };
}
