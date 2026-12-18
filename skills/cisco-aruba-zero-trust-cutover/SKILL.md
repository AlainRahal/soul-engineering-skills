---
name: cisco-aruba-zero-trust-cutover
description: Enterprise L2/L3 switch cutover checklist enforcing SSHv2/NETCONF, 802.1X, BPDU Guard, DAI, OSPF/BGP HMAC-SHA-256 authentication, and out-of-band rollback.
---

# Cisco & Aruba Zero-Trust Cutover Skill

## Pre-Cutover 10-Point Verification Gate
1. Confirm Out-of-Band (OOB) serial/management console reachability prior to running change commands.
2. Enforce `transport input ssh` (SSHv2 only); reject Telnet/HTTP/SNMPv1-v2c cleartext management.
3. Verify `spanning-tree portfast bpduguard default`, DHCP Snooping, and Dynamic ARP Inspection (DAI) on access VLANs.
4. Validate L3 routing authentication (`ip ospf message-digest` / BGP TCP-AO / HMAC-SHA-256 keychains) and symmetric MTU.
5. Stage a timed `reload in` or config-replace rollback safeguard before committing.
