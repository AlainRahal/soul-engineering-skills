---
name: itil-v4-incident-triage
description: ITIL v4 Incident Management, Impact/Urgency P1-P4 SLA classification, KEDB root-cause correlation, and ISO/IEC 20000 executive incident reporting.
---

# ITIL v4 Incident Triage Skill

## Mandatory Execution Order
1. **Sanitize Telemetry:** Redact RFC 1918 IPs, MACs, emails, and credentials before external or AI analysis.
2. **Classify Priority (`P1`–`P4`):** Compute SLA target from `Impact x Urgency` (P1: 15m, P2: 30m, P3: 120m, P4: 480m).
3. **Correlate KEDB:** Check Known Error Database (`INC-001`–`INC-010`) before attempting ad-hoc restarts.
4. **Change Enablement Gate:** Require explicit Change Advisory / HITL approval for any stateful remediation.
5. **Post-Incident Review (PIR):** Document root cause, verified restoration check, and preventive problem record.
