# Digital Asset Ownership Model — Hary

**Document ID:** DOC-OWN-001  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Legal & Technology Risk Analyst / Technical Project Manager

---

## 1. Core Principle

**The client/student always owns their digital assets.** Hary never takes ownership of a client's domain, hosting account, source code repository, payment gateway merchant account, or email infrastructure. Hary may hold temporary access for delivery and maintenance, but never permanent control.

For education/kits: the student/member purchases access to code or templates. Access is granted per plan tier — Hary never holds the only copy of code a student paid for.

This is non-negotiable and is stated in every contract and terms of service.

## 2. Asset Categories & Ownership

| Asset Category | Who Owns | Who Pays | Who Configures | Hary Role |
|---|---|---|---|---|
| Domain name | Client | Client (registrar invoice) | Client (with Hary guidance) | Advisory only |
| DNS records | Client | Client | Client (with Hary guidance) | Advisory only |
| SSL certificates | Client | Client | Client or Hary (per delivery model) | Setup support |
| Hosting / cloud account | Client (Model A) or Hary-managed (Model B) | Client or Hary recharged | Client or Hary | Config & deploy |
| Source code repository (client project) | Client (Full IP Transfer) or Hary (Licence/Managed/SaaS) | N/A | Client or Hary | Handover or access |
| Source code repository (kit/template/tutorial) | Hary (IP retained) | Customer pays for access | Hary | Grants access per plan |
| Database | Client | Client (infra cost) | Hary (build), Client (owns data) | Build & maintain |
| Email (business/transactional) | Client | Client | Client (with Hary guidance) | Advisory only |
| Payment gateway merchant account | Client | Client (transaction fees) | Client (KYC/KYB) | Integration only |
| AI model API keys | Client or Hary (per agreement) | Client or Hary | Client or Hary | Configuration |
| Backups | Client | Client | Hary (runs), Client (owns) | Execute & verify |
| Client/student data | Client/student | N/A | Client/student (supplies), Hary (processes) | Process per DPA |

## 3. Code & Repository Access by Plan (Education/Kits)

Hary sells code access in three ways. Access tier depends on what the customer purchased:

| Plan / Purchase | Code Access | Delivery Method | Duration | Can Clone? | Can Add Collaborators? |
|---|---|---|---|---|---|
| Standalone kit/template purchase (SVC-EDU-010 to 014) | One-time repo access | GitHub repo invite or ZIP download | Permanent (one-time fee) | Yes | No (read-only or collaborator) |
| Tutorial code access (sold individually) | Repo access to tutorial repo | GitHub repo invite | Permanent (one-time fee) | Yes | No |
| Community Basic (student) | No code repo access | Resource library, roadmaps | Active subscription | N/A | N/A |
| Community Pro (practitioner) | Kit discounts (20% off), optional repo access | GitHub repo invite per kit purchased | Active subscription + kit purchase | Yes (per kit) | No |
| Community Enterprise (team) | Team seats, admin dashboard, repo access per kit | GitHub org access + team management | Active subscription + kit purchase | Yes (per kit) | Yes (team members) |
| Bootcamp/Career Track student | Course project repos (student's own work) | Student's GitHub account | Permanent | Yes | Yes |

**Key rule:** If a student/member pays for code access (kit, template, tutorial, or bootcamp project), they receive the code in a repository they can access. Hary does not hold the only copy.

## 4. Delivery Models & Access Rights

| Model | Infrastructure Owner | Credential Holder | Hary Access Level | Contract End |
|---|---|---|---|---|
| **A: Client-owned** | Client | Client | Time-limited, revocable | Full handover, Hary access revoked |
| **B: Company-managed** | Hary (operates), Client (beneficial) | Hary | Admin during contract | Migrate to client or new provider |
| **C: Self-hosted** | Client | Client | Deploy & train | Client takes full control |
| **D: Private/Hybrid cloud** | Per agreement | Per agreement | Per agreement | Per agreement |
| **E: Hary-operated SaaS** | Hary | Hary | N/A (subscription access) | Subscription ends, data export |

Never mix client-owned resources with company-owned resources without a written agreement specifying who pays, who controls credentials, and what happens at contract end.

For full details on what Hary operates under Model B (provisioning, monitoring, patching, backups, DR, incident response, monthly reporting, exit migration), see **DOC-OWN-004 Infrastructure Management Model**.

## 5. Access Tiers for Developers

| Tier | What They Can Do | Duration | Approval |
|---|---|---|---|
| **Viewer** | Read-only (logs, dashboards, metrics) | Contract duration | Client grants |
| **Developer** | Deploy code, configure services, view data | Project phase only | Client grants, time-boxed |
| **Admin** | Change billing, delete resources, manage users | Exceptional, written approval only | Client explicit written approval |
| **Emergency** | Incident response only | 24–72 hours | Client or designated emergency contact |

Hary never requests Admin access unless the delivery model requires it and the client consents in writing.

## 6. What Hary Never Does

- Never registers a domain in Hary's name for a client
- Never creates a client's hosting account under Hary's corporate account without Model B agreement
- Never holds the only copy of source code a client paid for without a written escrow or handover plan
- Never creates payment gateway accounts under Hary's business details for a client
- Never sets up MFA/recovery using Hary employee phone numbers or emails
- Never stores plaintext client credentials in Hary systems
- Never revokes a student's access to code they paid for without cause and refund

## 7. Assumptions Requiring Validation

- Student willingness to create and own accounts (some prefer Hary to "just handle it")
- Legal enforceability of ownership clauses in Nigerian and target jurisdictions
- GitHub org/team access for Enterprise community tier
- Whether kit/template code should be delivered via private repo invite or ZIP download
