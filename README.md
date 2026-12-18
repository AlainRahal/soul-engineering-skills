# soul-engineering-skills

> **Composable, Model-Agnostic Engineering Skills for Real Infrastructure & Security Teams.**  
> Drop-in `SKILL.md` playbooks for **Gemini CLI, Claude Code, Codex, and GitHub Copilot**—covering **ITIL v4 Incident Triage**, **Cisco & Aruba Zero-Trust Cutovers**, **NIST SP 800-207 AI Guardrails**, **Bitcoin BIP Cryptography**, and **Strict Web CSP/SHA-256 SRI Hardening**.

Built by **[Alain Rahal](https://alainrahal.github.io/)** ([GitHub](https://github.com/AlainRahal) · [LinkedIn](https://www.linkedin.com/in/alain-rahal-it/)).

## Included Skills (`skills/`)

| Skill | Standard / Scope |
|---|---|
| `itil-v4-incident-triage` | ITIL v4 `P1`–`P4` SLA matrix, KEDB correlation, ISO/IEC 20000 PIR |
| `cisco-aruba-zero-trust-cutover` | 802.1X, BPDU Guard, DAI, OSPF/BGP HMAC-SHA-256, OOB rollback |
| `nist-sp-800-207-ai-guardrails` | RFC 1918/PII/PEM redaction, prompt-injection defense, HITL gates |
| `bitcoin-bip-cryptography-audit` | `HASH256`, `HASH160`, Base58Check, BIP-173/350, SPV Merkle, BIP-360 |
| `web-csp-sri-sha256-hardening` | Strict CSP (`script-src 'self'`), SHA-256 SRI manifest, RFC 9116 |

## Usage & Validation
```bash
npm test
node src/cli.js list
node src/cli.js validate
```

## Contributing
MIT-licensed open-source collection—fork and submit new vendor-neutral skills under `skills/<skill-name>/SKILL.md`. See [CONTRIBUTING.md](CONTRIBUTING.md).
