# Contributing to `soul-engineering-skills`

Every skill is a self-contained, model-agnostic `SKILL.md` module compatible with modern coding agents (Gemini CLI, Claude Code, Codex, GitHub Copilot).

## Starter Tasks (`good first issue`)
1. Add a BGP Route-Reflector & RPKI ROA validation skill under `skills/`.
2. Add an ISO/IEC 20000 / ISO/IEC 27001 evidence-collection checklist skill.
3. Extend `src/cli.js` to copy selected skills directly into `.agents/skills/` or `.gemini/skills/`.

## Validation Before PR
Run `npm test` to verify YAML frontmatter (`name`, `description`), required sections, and zero-leak compliance across all skills.
