# Provider Management Guide — AWS, Vercel, GitHub, Paystack, Flutterwave

**Document ID:** DOC-OWN-009  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** DevOps & Cloud Infrastructure Engineer

---

## 1. Amazon Web Services (AWS)

| Item | Detail |
|---|---|
| Account owner | Client (creates with business email) |
| Payment | Client's credit card (charged by AWS directly) |
| Hary access | IAM user with limited permissions (not root) |
| What Hary configures | EC2, RDS, S3, CloudFront, IAM roles, Lambda |
| Client must save | Root login, MFA recovery codes, billing alerts |
| Monthly cost | Variable (usage-based); client must monitor |
| Red flag | Hary asking for root login credentials |

**Recommended IAM policy for Hary:** Read-only + deploy permissions for specific services, no billing changes, no user management.

## 2. Vercel

| Item | Detail |
|---|---|
| Account owner | Client |
| Payment | Client (charged by Vercel) |
| Hary access | Team member (developer role) |
| What Hary configures | Project import, build settings, environment variables, domains |
| Client must save | Login, MFA recovery codes, team settings |
| Monthly cost | Free tier available; Pro $20/user/mo |
| Red flag | Hary creating Vercel account under their own company |

## 3. GitHub

| Item | Detail |
|---|---|
| Account owner | Client (or student for course work) |
| Payment | Client (if private repos require paid plan) |
| Hary access | Repository collaborator (write), not owner/admin |
| What Hary does | Pushes code, manages branches, pull requests |
| Client/student must save | Login, MFA recovery codes, repository URL |
| Monthly cost | Free for public repos; paid for private/org features |
| Red flag | Hary being the only admin on the repository |

**For students:** Create your own GitHub account. If Hary invites you to a course repo, accept the invite. You can clone, fork, and modify.

## 4. Paystack (Nigeria)

| Item | Detail |
|---|---|
| Account owner | Client (business registration required) |
| KYC | CAC, BVN, ID, business bank account |
| Payment | Transaction fees deducted by Paystack |
| Hary access | None to dashboard; API keys shared via password manager |
| What Hary does | Integrates Paystack API (payment initialization, webhook verification) |
| Client must save | Merchant dashboard login, API keys (public/secret), recovery codes |
| Monthly cost | No monthly fee; ~1.5% per transaction (verify current rate) |
| Red flag | Hary asking to receive client's customer payments into Hary account |

## 5. Flutterwave (Nigeria / International)

| Item | Detail |
|---|---|
| Account owner | Client |
| KYC | CAC, BVN, ID, business documents |
| Payment | Transaction fees deducted by Flutterwave |
| Hary access | None to dashboard; API keys shared via password manager |
| What Hary does | Integrates Flutterwave API (payments, transfers, virtual cards) |
| Client must save | Dashboard login, API keys, recovery codes |
| Monthly cost | No monthly fee; transaction-based (verify current rate) |
| Red flag | Hary opening Flutterwave account under Hary business details |

## 6. DigitalOcean / Hetzner (VPS Hosting)

| Item | Detail |
|---|---|
| Account owner | Client (or Hary if Model B) |
| Payment | Client card or Hary recharged |
| Hary access | Team member or API token |
| What Hary configures | Droplets, databases, load balancers, backups, firewalls |
| Client must save | Control panel login, SSH keys, billing email |
| Monthly cost | Fixed per droplet (e.g., $6–$48/mo) |
| Red flag | Hary being sole account holder |

## 7. Cloudflare (DNS, SSL, CDN)

| Item | Detail |
|---|---|
| Account owner | Client |
| Payment | Client (free tier available) |
| Hary access | DNS editor (temporary) |
| What Hary configures | DNS records, SSL/TLS, page rules |
| Client must save | Login, nameserver details (must point domain here) |
| Monthly cost | Free tier sufficient for most small sites |
| Red flag | Hary changing nameservers without client knowledge |

## 8. SendGrid / Mailgun / Postmark (Transactional Email)

| Item | Detail |
|---|---|
| Account owner | Client |
| Payment | Client (free tier available) |
| Hary access | API key only (no dashboard access needed) |
| What Hary does | Configures SMTP/API in application |
| Client must save | API key, sender domain verification |
| Monthly cost | Free tier ~100 emails/day; paid scales up |
| Red flag | Hary sending emails from Hary's own SendGrid account |

## 9. Generic Provider Rules for Hary

1. Client creates account with client's business email.
2. Client pays provider directly (or is recharged at cost under Model B).
3. Hary receives least-privilege access only.
4. Hary never holds the only admin access.
5. Client can remove Hary at any time.
6. Hary documents all provider configurations in the handover package.

## 10. Assumptions Requiring Validation

- Provider pricing may change; client should verify before budgeting
- Some providers have country restrictions (e.g., Stripe not directly available in Nigeria without Stripe Atlas)
- API rate limits and quotas vary by plan
