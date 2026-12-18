---
name: web-csp-sri-sha256-hardening
description: Static and full-stack web hardening enforcing strict Content-Security-Policy (no unsafe-inline), SHA-256 Subresource Integrity (SRI), HSTS, and RFC 9116 security.txt.
---

# Web CSP & SHA-256 SRI Hardening Skill

## Hardening Checklist
1. **Strict CSP:** Enforce `default-src 'self'; script-src 'self'; style-src 'self'; connect-src 'none'; object-src 'none'; base-uri 'self'; form-action 'none';` — zero inline `<script>` or `style="..."` attributes.
2. **SHA-256 SRI:** Compute base64 `sha256-...` digests for every CSS and JS module and embed `integrity="sha256-..." crossorigin="anonymous"`.
3. **Integrity Manifest:** Publish a machine-verifiable `sha256-manifest.json` covering 100% of deployed artifacts.
4. **Vulnerability Disclosure:** Maintain `/.well-known/security.txt` per RFC 9116 with valid `Expires` and `Canonical` fields.
