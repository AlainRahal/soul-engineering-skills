import fs from 'node:fs';
import path from 'node:path';

/**
 * Parses YAML-like frontmatter (`name` and `description`) plus a hierarchical Markdown section AST.
 * Ignores headings inside fenced code blocks (```) to avoid false section detection.
 * @param {string} markdown
 */
export function parseSkillDocument(markdown = '') {
  const match = String(markdown).match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) {
    return { valid: false, name: '', description: '', body: '', sections: [], h1: '' };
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

  const sections = [];
  let h1 = '';
  let currentSection = null;
  let inCodeFence = false;

  for (const rawLine of body.split(/\r?\n/)) {
    const trimmed = rawLine.trim();
    if (trimmed.startsWith('```')) {
      inCodeFence = !inCodeFence;
      if (currentSection) currentSection.lines.push(rawLine);
      continue;
    }
    if (!inCodeFence) {
      const h1Match = trimmed.match(/^#\s+(.+)$/);
      if (h1Match && !h1) {
        h1 = h1Match[1].trim();
        continue;
      }
      const h2Match = trimmed.match(/^##\s+(.+)$/);
      if (h2Match) {
        currentSection = { title: h2Match[1].trim(), lines: [] };
        sections.push(currentSection);
        continue;
      }
    }
    if (currentSection && trimmed.length > 0) {
      currentSection.lines.push(trimmed);
    }
  }

  const hasValidSections = sections.length > 0 && sections.every((s) => s.lines.length > 0);
  const valid = /^[a-z0-9-]+$/.test(name) && description.length >= 20 && body.length >= 40 && Boolean(h1) && hasValidSections;

  return { valid, name, description, body, h1, sections };
}

/**
 * Backward-compatible frontmatter parser backed by the hierarchical Markdown AST parser.
 * @param {string} markdown
 */
export function parseSkillFrontmatter(markdown = '') {
  return parseSkillDocument(markdown);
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
      return { folder: dir.name, valid: false, name: dir.name, description: '', sectionCount: 0, path: skillPath };
    }
    const raw = fs.readFileSync(skillPath, 'utf8');
    const parsed = parseSkillDocument(raw);
    return {
      folder: dir.name,
      valid: parsed.valid && parsed.name === dir.name,
      name: parsed.name,
      description: parsed.description,
      sectionCount: parsed.sections.length,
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


/**
 * Generates a schema-valid SKILL.md template ready for submission under skills/<name>/.
 * @param {{ name: string, description: string, heading?: string, sections?: string[] }} options
 * @returns {string}
 */
export function generateSkillTemplate({ name, description, heading, sections = ['Pre-Flight Checks', 'Execution Steps', 'Verification'] } = {}) {
  const cleanName = String(name || '').trim().toLowerCase();
  const cleanDesc = String(description || '').trim();
  if (!/^[a-z0-9-]+$/.test(cleanName)) {
    throw new RangeError(`Invalid skill name (use lowercase alphanumeric and hyphens): ${name}`);
  }
  if (cleanDesc.length < 25) {
    throw new RangeError('Skill description must be at least 25 characters.');
  }
  const title = heading || cleanName.split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join(' ');
  const sectionBlocks = sections.map((s) => `## ${s}\n1. Document deterministic requirement here.`);
  return [
    '---',
    `name: ${cleanName}`,
    `description: ${cleanDesc}`,
    '---',
    '',
    `# ${title}`,
    '',
    ...sectionBlocks
  ].join('\n') + '\n';
}
