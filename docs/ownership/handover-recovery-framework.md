# Handover & Recovery Framework — Hary

**Document ID:** DOC-OWN-006  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager

---

## 1. What Triggers Handover

- Contract completion
- Contract termination (by either party)
- Client request to move to another developer
- Hary ceases operations
- Maintenance subscription cancellation (for managed assets)
- Student/member cancellation (community access ends; downloaded materials retained)

## 2. Full Handover Package (Delivered Within 14 Days)

| Item | Description | Format |
|---|---|---|
| Source code | Complete repository with commit history | Git repository access transfer |
| Database schema | Table structures, relationships, migrations | SQL / Prisma schema |
| API documentation | Endpoints, request/response examples, auth | Markdown / OpenAPI |
| Environment template | `.env.example` with variable names (no real secrets) | Text file |
| Deployment guide | Step-by-step instructions to deploy | Markdown |
| Setup instructions | Prerequisites, install steps, configuration | Markdown |
| Testing documentation | How to run tests, test accounts | Markdown |
| Technical architecture | System diagram, tech stack, third-party deps | Markdown / diagram |
| User manual | How to use the application | Markdown / PDF |
| Admin manual | How to administer the application | Markdown / PDF |
| Infrastructure inventory | Domains, servers, databases, storage, SSL, providers | Spreadsheet |
| Backup & restoration instructions | How to restore from backup | Markdown |
| Dependency inventory | Libraries, versions, licences | SBOM or lockfile |
| Model & dataset docs | For AI projects: model cards, dataset provenance | Markdown |

## 3. Code Handover for Students & Buyers

For students who purchased kit/template/tutorial access:

- **Repo access:** GitHub invitation remains active (one-time purchase) or expires with subscription (community tier)
- **Download option:** ZIP download available as alternative to GitHub access
- **IP licence:** Customer receives a licence to use, modify, and deploy the code; Hary retains ownership of the original kit/template/tutorial
- **No ongoing obligation:** Hary is not obligated to update purchased code unless a separate maintenance agreement exists

## 4. Credential Handover Procedure (Secure)

1. **Do not** send live credentials via email, WhatsApp, or Slack.
2. Client creates new credentials or rotates existing ones.
3. Hary provides time-limited access for client to verify handover.
4. Client confirms receipt and functionality.
5. Hary revokes all access.
6. Revocation is logged with date, time, and person who revoked.

## 5. If Hary Becomes Unavailable (Bus Factor)

The client can recover control without Hary because:

- Domain is registered to client (registrar login in client's password manager)
- Hosting account is client-owned (or Hary-managed with migration path)
- Source code is in client-owned GitHub repository
- Payment gateway is client's merchant account
- Recovery codes were saved during onboarding
- Handover package exists from project delivery

**For students/buyers:** Code purchased remains accessible via GitHub invite or downloaded ZIP even if Hary ceases operations.

**Client action plan if Hary disappears:**
1. Log into domain registrar using saved credentials.
2. Log into hosting/cloud using saved credentials.
3. Log into GitHub using saved credentials.
4. Remove Hary collaborators.
5. Add new developer as collaborator.
6. Export database backups.
7. Update DNS if changing hosting provider.
8. Update payment API keys if changing integration.

## 6. If Client Becomes Unavailable

Hary does not assume control of client assets. Hary:
- Stops work and invoices for completed milestones
- Attempts contact through contracted channels
- After 90 days of no contact, suspends services (per contract)
- Does not access client accounts without written authorization
- Does not transfer client assets to Hary ownership

**For students:** If a student stops paying installments, Hary may suspend course access per the enrolment agreement but does not delete student work unless required by law.

## 7. New Developer Onboarding (After Hary)

A new developer needs:

1. Repository access (client adds them as collaborator)
2. Hosting access (client invites them)
3. Domain/DNS access (if they need to configure)
4. Environment variables (client shares via password manager)
5. Handover package from Hary
6. API keys for third-party services (client provides)

A competent developer should be productive within 1–2 weeks if the handover package is complete.

## 8. Migration Path (Changing Framework/Provider)

If client wants to rebuild on a different framework:

1. Export data from current database (SQL dump, CSV, JSON).
2. Export source code from repository.
3. Export media/assets from storage.
4. New developer builds on new stack using exported data.
5. Point domain to new hosting.
6. Keep old hosting running for 30 days as read-only fallback.
7. Cancel old hosting after migration verified.

Hary can perform migration as a separate priced engagement.

## 9. Data Export Formats

| Data Type | Export Format |
|---|---|
| Users/records | CSV, JSON, or SQL dump |
| Files/media | Original files from object storage |
| Emails | Depends on email provider (IMAP export) |
| Analytics | CSV from analytics platform |
| Subscriptions | CSV from payment gateway |
| Course materials | ZIP/PDF download (student-retained) |

## 10. Assumptions Requiring Validation

- Client/student stores recovery credentials securely enough to recover without Hary
- Provider export tools support needed formats
- New developer can understand handover documentation
- Legal right to export and migrate data under client contracts with end users
