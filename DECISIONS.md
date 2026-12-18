# Architecture Decisions & Known Limitations

## 1. Lightweight Zero-Dependency Frontmatter Parser
- **Decision:** `parseSkillFrontmatter()` parses flat `name:` and `description:` keys in zero-dependency Node.js ES Modules instead of pulling in an external YAML parser.
- **Known Limitation:** Multi-line YAML blocks, nested objects, and anchored aliases are intentionally unsupported. Keeping metadata flat (`name` + single-line `description`) guarantees deterministic validation across Gemini CLI, Claude Code, Codex, and GitHub Copilot without supply-chain dependencies.

## 2. Deterministic Directory-Name Parity
- **Decision:** `listSkills()` requires each skill's frontmatter `name` to match its parent folder name (`parsed.name === dir.name`).
- **Why:** Prevents silent skill collisions or shadowing when bundles are exported into `.agents/skills/` or `.gemini/skills/`.
