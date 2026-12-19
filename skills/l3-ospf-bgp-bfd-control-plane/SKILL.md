---
name: l3-ospf-bgp-bfd-control-plane
description: Cisco IOS-XE and ArubaOS-CX Layer 3 control-plane hardening skill: OSPF passive-default with HMAC-SHA-256 keychains, BGP TTL security and prefix-lists, hardware BFD, and tiered CoPP.
---

# L3 OSPF, BGP & BFD Control-Plane Hardening Skill

## 1. Routing Authentication & Topology Discipline
1. **OSPF Passive-Default:** Configure `passive-interface default` globally and enable explicit point-to-point adjacencies only on authenticated core/distribution links.
2. **Cryptographic Keychains:** Enforce rotating HMAC-SHA-256 authentication on OSPFv2/OSPFv3 and TCP-AO / TTL security (`ttl-security hops 1`) with explicit inbound/outbound prefix-lists and `maximum-prefix` guards on BGP peers.

## 2. Sub-Second Failover & Control Plane Policing (CoPP)
1. **Hardware-Offloaded BFD:** Bind Bidirectional Forwarding Detection (`interval 100 min_rx 100 multiplier 3`) directly to OSPF and BGP neighbors for deterministic optical/sub-interface convergence.
2. **Tiered CoPP & ECMP Symmetry:** Protect OSPF/BGP/BFD control queues above telemetry and aggressively rate-limit glean/ARP-miss traffic; verify symmetric ECMP next-hop counters prior to enabling strict uRPF.
