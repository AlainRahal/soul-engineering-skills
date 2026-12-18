---
name: bitcoin-bip-cryptography-audit
description: Applied Bitcoin cryptography verification covering HASH256, HASH160, constant-time Base58Check, BIP-173/BIP-350 Bech32m, SPV Merkle proofs, and BIP-360 post-quantum readiness.
---

# Bitcoin BIP Cryptography Audit Skill

## Verification Standards
1. **Deterministic Hashing:** Use `HASH256` (`SHA-256(SHA-256(x))`) for block/tx commitments and `HASH160` (`RIPEMD-160(SHA-256(x))`) for legacy/P2SH scripts.
2. **Address Integrity:** Enforce constant-time 4-byte checksum comparison for Base58Check and strict polymod validation for BIP-173 (`bc1q...`) and BIP-350 (`bc1p...`).
3. **SPV Inclusion Proofs:** Convert little-endian txids to internal byte order before Merkle branch hashing; verify odd-leaf duplication.
4. **Post-Quantum Hygiene:** Avoid address reuse so public keys stay shielded behind 128-bit quantum-resistant hashes until spend, tracking BIP-360 & NIST FIPS 204/205 migration paths.
