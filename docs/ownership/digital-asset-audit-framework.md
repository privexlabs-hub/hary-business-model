# Digital Asset Audit Framework — Hary

**Document ID:** DOC-OWN-007  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Technical Project Manager / Cybersecurity Architect

---

## 1. Purpose

A digital asset audit answers: "What do we own, where does it live, who pays for it, who has access, and what happens if our developer disappears?"

This audit should be performed:
- Before signing with a new developer
- Annually (as hygiene)
- After a developer leaves or contract ends
- Before migrating infrastructure
- When the business is being sold or acquired

**For students:** Before enrolling in a bootcamp that includes code access, verify you will receive repo access or download rights.

## 2. Asset Register Template

| Asset | Provider | Account Owner | Email Used | Monthly Cost | Who Pays | Access Level | Recovery Codes Saved? | MFA Enabled? | Renewal Date | Notes |
|---|---|---|---|---|---|---|---|---|---|---|
| Domain | Namecheap | Client | hello@biz.com | ₦8,000/yr | Client | Owner | Yes | Yes | 2027-03 | Primary domain |
| Hosting | Vercel | Client | hello@biz.com | $20/mo | Client | Owner + Hary dev | Yes | Yes | Monthly | Production site |
| Repository | GitHub | Client | hello@biz.com | Free | Client | Owner + Hary collab | Yes | Yes | N/A | Private repo |
| Database | Supabase | Client | hello@biz.com | $25/mo | Client | Owner + Hary dev | Yes | Yes | Monthly | Customer data |
| Email | Google Workspace | Client | admin@biz.com | $6/user/mo | Client | Owner | Yes | Yes | Monthly | Business email |
| Transactional | SendGrid | Client | hello@biz.com | Free tier | Client | Owner + Hary editor | Yes | Yes | Monthly | Password resets |
| Payments | Paystack | Client | hello@biz.com | 1.5% per txn | Client | Owner | Yes | Yes | N/A | KYC complete |
| SSL | Let's Encrypt | Hary (setup) | N/A | Free | N/A | Hary editor | N/A | N/A | 90 days | Auto-renew |
| Backups | AWS S3 | Hary (Model B) | Hary account | $5/mo | Hary recharged | Hary admin | N/A | Yes | Monthly | Daily backups |

## 3. Audit Checklist (Yes/No)

### Ownership
- [ ] Domain registered in client's legal name/business name
- [ ] Hosting account created under client's email/account
- [ ] Source code repository owned by client
- [ ] Payment gateway merchant account in client's name
- [ ] Business email owned by client (not developer's email)
- [ ] Student owns course project repo (if bootcamp/career track)

### Access Control
- [ ] Developer has least-privilege access only
- [ ] No shared passwords (each person has their own login)
- [ ] MFA enabled on all critical accounts
- [ ] Recovery codes saved and accessible to client/student
- [ ] Access review done within last 90 days
- [ ] Former employees/contractors removed from all accounts

### Billing
- [ ] All subscriptions have valid payment method on file
- [ ] Auto-renewal enabled for domain and critical services
- [ ] Client receives invoices directly (not forwarded by developer)
- [ ] No surprise charges in last 3 months
- [ ] Client knows total monthly infrastructure cost

### Recovery
- [ ] Client can log into domain registrar without developer
- [ ] Client can log into hosting without developer
- [ ] Client can log into GitHub without developer
- [ ] Client can restore from backup without developer
- [ ] Client has contact info for each provider's support
- [ ] Student can access purchased code repo without Hary intervention

### Security
- [ ] No plaintext credentials in email, chat, or documents
- [ ] Password manager used for all credentials
- [ ] Database backups are encrypted
- [ ] Backups tested within last 90 days
- [ ] SSL certificates valid and auto-renewing

## 4. Audit Frequency & Owner

| Audit Type | Frequency | Owner | Output |
|---|---|---|---|
| Access review | Quarterly | Client + Hary | Access removed for leavers |
| Full asset audit | Annually | Client | Updated asset register |
| Security review | Annually | Hary or third party | Findings & remediation |
| Backup restore test | Quarterly | Hary | Restore success/failure log |
| Domain expiry check | Monthly | Client | Renewal confirmation |
| Student code access verification | Per enrolment | Student | Confirmed repo access or download |

## 5. Red Flags (Stop and Investigate)

- Developer registered the domain in their name
- Developer created hosting under their company account
- Developer holds the only admin access to GitHub
- Client doesn't know their monthly hosting cost
- Developer says "just give me your password"
- No backups, or backups tested never
- Developer uses their personal email for client accounts
- Student paid for code access but hasn't received repo invite/download

## 6. Assumptions Requiring Validation

- Client/student has time to perform quarterly access reviews
- Client/student uses a password manager consistently
- Client/student keeps recovery codes accessible but secure
