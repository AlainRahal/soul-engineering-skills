# soul-engineering-skills

**Composable, Model-Agnostic Engineering Playbooks for Coding Agents & Real Infrastructure Teams** — By **[Alain Rahal](https://alainrahal.github.io/)**

[Engineering Portfolio](https://alainrahal.github.io/projects/) · [ITIL v4 Runbooks](https://alainrahal.github.io/runbooks/) · [LinkedIn](https://www.linkedin.com/in/alain-rahal-it/) · [Release v1.0.0](https://github.com/AlainRahal/soul-engineering-skills/releases/tag/v1.0.0)

---

## Overview

Most AI prompts break down when handed real enterprise tasks: they skip Out-of-Band rollback checks before editing switches, leak RFC 1918 management IPs into logs, or ignore strict CSP and cryptographic verification rules.

**`soul-engineering-skills`** packages operational engineering discipline into small, readable `SKILL.md` files that drop directly into **Gemini CLI, Claude Code, Codex, and GitHub Copilot**—with a zero-dependency Node.js validator guaranteeing clean frontmatter and folder-name parity on every commit.

---

## Measured Behavior & Repository Hygiene

| Check | Result |
|---|---|
| Automated unit test suite (`node --test`) | **2 / 2 passing** (`CI Run #2`) |
| Validated `SKILL.md` playbooks | **5 / 5 valid** (`node src/cli.js validate`) |
| External runtime dependencies | **0** (Node.js standard library only) |
| Architecture & tradeoffs documented | [DECISIONS.md](DECISIONS.md) |

---

## Included Skills (`skills/`)

| Skill | Standard / Scope | What It Enforces |
|---|---|---|
| `itil-v4-incident-triage` | ITIL v4 / ISO/IEC 20000 | Telemetry redaction, `P1`–`P4` SLA classification, KEDB matching, Change Gate & PIR |
| `cisco-aruba-zero-trust-cutover` | Cisco IOS-XE / ArubaOS-CX | OOB console check, SSHv2 only, BPDU Guard/DAI, routing auth & rollback timer |
| `nist-sp-800-207-ai-guardrails` | NIST SP 800-207 / OWASP LLM | Ingress PII/PEM masking, prompt-injection defense, least privilege & HITL gates |
| `bitcoin-bip-cryptography-audit` | BIP-173 / BIP-350 / BIP-360 | `HASH256`/`HASH160`, constant-time Base58Check, Bech32m, SPV Merkle & PQ hygiene |
| `web-csp-sri-sha256-hardening` | Strict CSP / RFC 9116 | Zero inline script/style CSP, base64 SHA-256 SRI digests, integrity manifest & `security.txt` |

---

## Design Boundaries (What This Repository Does Not Do)
- **Lightweight Frontmatter Parser:** `parseSkillFrontmatter()` intentionally parses flat `name:` and `description:` keys only (no multi-line YAML objects or external parser dependencies). See [DECISIONS.md](DECISIONS.md).
- **Read-Only Guidance:** Skills instruct agents safely and never bundle credentials, hostnames, or destructive execution scripts.

---

## Quick Start

`````bash
npm test
node src/cli.js list
node src/cli.js validate
```

## Contributing
Fork and submit new vendor-neutral skills under `skills/<skill-name>/SKILL.md`. See [CONTRIBUTING.md](CONTRIBUTING.md) and [SECURITY.md](SECURITY.md).
