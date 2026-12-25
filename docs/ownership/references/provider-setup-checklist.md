# Provider Setup Checklist — Reference

**Document ID:** DOC-OWN-REF-003  
**Version:** 1.0  
**Status:** Draft  
**Owner:** DevOps & Cloud Infrastructure Engineer

---

## 1. Amazon Web Services (AWS)

| Step | Action | Owner |
|---|---|---|
| 1 | Create AWS account with business email | Client |
| 2 | Add business credit card | Client |
| 3 | Enable MFA (authenticator app) | Client |
| 4 | Save root login + recovery codes | Client (password manager) |
| 5 | Create IAM user for Hary with limited permissions | Client |
| 6 | Invite Hary IAM user (not root access) | Client |
| 7 | Set up billing alerts | Client |
| 8 | Configure services (EC2, RDS, S3, etc.) | Hary |

**Hary access level:** IAM user with limited permissions — never root.

---

## 2. Vercel

| Step | Action | Owner |
|---|---|---|
| 1 | Create Vercel account with business email | Client |
| 2 | Add payment method (if Pro plan) | Client |
| 3 | Enable MFA | Client |
| 4 | Save login + recovery codes | Client |
| 5 | Invite Hary as team member (developer role) | Client |
| 6 | Import project, configure build settings | Hary |
| 7 | Add custom domain | Client or Hary |

**Hary access level:** Team member (developer), not billing admin.

---

## 3. GitHub

| Step | Action | Owner |
|---|---|---|
| 1 | Create GitHub account with business email | Client |
| 2 | Create private repository | Client |
| 3 | Enable MFA | Client |
| 4 | Save login + recovery codes | Client |
| 5 | Invite Hary as collaborator (write, not admin) | Client |
| 6 | Hary pushes code with full commit history | Hary |
| 7 | At handover: client removes Hary, adds new dev | Client |

**Hary access level:** Collaborator (write), not owner/admin.

**For students:** Create your own GitHub account. If Hary invites you to a course repo, accept the invite. You can clone, fork, and modify.

---

## 4. Paystack (Nigeria)

| Step | Action | Owner |
|---|---|---|
| 1 | Register merchant account in business name | Client |
| 2 | Complete KYC/KYB (CAC, BVN, ID, bank account) | Client |
| 3 | Connect business bank account for settlements | Client |
| 4 | Generate API keys (public/secret) | Client |
| 5 | Share API keys via password manager vault | Client → Hary |
| 6 | Hary integrates Paystack API into application | Hary |
| 7 | Hary never logs into merchant dashboard unless asked | Hary |

**Hary access level:** API keys only — no dashboard access.

---

## 5. Flutterwave (Nigeria / International)

| Step | Action | Owner |
|---|---|---|
| 1 | Register merchant account in business name | Client |
| 2 | Complete KYC/KYB | Client |
| 3 | Generate API keys | Client |
| 4 | Share API keys via password manager vault | Client → Hary |
| 5 | Hary integrates Flutterwave API | Hary |

**Hary access level:** API keys only.

---

## 6. DigitalOcean / Hetzner (VPS)

| Step | Action | Owner |
|---|---|---|
| 1 | Create account with business email | Client (or Hary if Model B) |
| 2 | Add payment method | Client |
| 3 | Enable MFA | Client |
| 4 | Create droplets, databases, load balancers | Hary |
| 5 | Save control panel login + SSH keys | Client |
| 6 | Invite Hary as team member (if applicable) | Client |

**Hary access level:** Team member or API token — not sole account holder.

---

## 7. Cloudflare (DNS, SSL, CDN)

| Step | Action | Owner |
|---|---|---|
| 1 | Create account with business email | Client |
| 2 | Add domain, update nameservers at registrar | Client |
| 3 | Configure DNS records, SSL/TLS | Hary (temporary) |
| 4 | Save login + nameserver details | Client |

**Hary access level:** DNS editor (temporary only).

---

## 8. SendGrid / Mailgun / Postmark (Transactional Email)

| Step | Action | Owner |
|---|---|---|
| 1 | Create account with business email | Client |
| 2 | Verify sender domain (SPF, DKIM, DMARC) | Hary (DNS config) |
| 3 | Generate API key | Client |
| 4 | Share API key via password manager | Client → Hary |
| 5 | Hary configures SMTP/API in application | Hary |

**Hary access level:** API key only.

---

## 9. Generic Rules for All Providers

1. **Client creates account** with client's business email — never Hary.
2. **Client pays provider directly** (or is recharged at cost under Model B).
3. **Hary receives least-privilege access only** — never sole admin.
4. **Client can remove Hary at any time.**
5. **Hary documents all configurations** in the handover package.
6. **No plaintext credentials** in email, WhatsApp, Slack, or documents.

---

## 10. Red Flags (Stop and Investigate)

- Hary registers domain in Hary's name
- Hary creates hosting under Hary's corporate account (Model A)
- Hary is the only admin on GitHub repository
- Hary asks for your password manager master password
- Hary uses SMS-only MFA on client accounts
- Client doesn't know monthly infrastructure cost

---

## 11. Assumptions Requiring Validation

- Provider pricing may change; verify before budgeting.
- Some providers have country restrictions (e.g., Stripe not directly available in Nigeria without Stripe Atlas).
- API rate limits and quotas vary by plan.
