# Asset Management Pricing — Hary

**Document ID:** DOC-OWN-010  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Financial & Pricing Analyst

---

## 1. How Hary Charges for Asset Management

Hary separates infrastructure costs from service fees. The client/student always pays provider invoices directly (Model A) or is recharged at cost plus markup (Model B). Hary's fees are for labor, advisory, and operations — never for the infrastructure itself.

## 2. Fee Categories

| Fee Type | What It Covers | Charged To | Frequency |
|---|---|---|---|
| Advisory / onboarding | Domain selection, account setup guidance, KYC documentation support | Client/student | One-time |
| Infrastructure setup | Configuring DNS, SSL, hosting, CI/CD, backups | Client | One-time (included in project fee or separate) |
| Management fee | Model B: operating infrastructure, monitoring, security patching | Client | Monthly |
| Maintenance retainer | Bug fixes, security scanning, dependency updates | Client | Monthly |
| Access audit | Quarterly access review, asset register update | Client | Quarterly |
| Handover / migration | Moving to new developer or provider | Client | One-time |
| Recovery assistance | Helping client regain control after developer disappearance | Client | One-time (hourly) |
| Kit/template/tutorial access | One-time code access (repo invite or download) | Student/buyer | One-time |
| Community subscription | Monthly/annual membership (Basic/Pro/Enterprise) | Member | Recurring |

## 3. Pricing Model (Assumptions — Require Validation)

| Service | Suggested Basis | Frequency | Notes |
|---|---|---|---|
| Digital asset onboarding advisory | Fixed package | One-time | Guides client/student through setup |
| Infrastructure setup fee | Fixed or % of project | One-time | DNS, SSL, hosting, CI/CD |
| Managed infrastructure (Model B) | % of infrastructure cost + fixed fee | Monthly | 10–20% of infra cost + base fee |
| Maintenance retainer | Fixed monthly | Monthly | Bug fixes, security, backups |
| Access audit | Fixed | Quarterly | Review access, update register |
| Handover package | Fixed | One-time | Full documentation + access transfer |
| Recovery assistance | Hourly | Per incident | Regaining control from absent developer |
| Kit/template/tutorial access | Fixed per item | One-time | ₦15,000–₦500,000 depending on item |
| Community subscription | Fixed monthly/annual | Recurring | ₦2,500–₦25,000/mo by tier |

**Important:** All prices above are placeholders and require market validation. Hary does not fabricate competitor pricing.

## 4. Infrastructure Pass-Through (No Markup or Disclosed Markup)

| Model | Who Pays Provider | Hary Charge |
|---|---|---|
| Model A (Client-owned) | Client pays provider directly | ₦0 pass-through |
| Model B (Company-managed) | Hary pays, recharges client | Cost + agreed markup % (disclosed in contract) |

Hary never marks up infrastructure without written client agreement.

## 5. Bundle with Existing Hary Service Categories

Asset management integrates with existing divisions:

- **Website Development:** Includes domain/DNS setup advisory, SSL, hosting selection
- **Custom Software:** Includes repository setup, deployment pipeline, environment config
- **AI Engineering:** Includes model API key management, usage monitoring
- **Automation:** Includes n8n/Make/Zapier account ownership advice
- **Education:** Student accounts owned by students; Hary never owns student data
- **Community:** Member accounts owned by members; Hary operates platform
- **Kits & Resources:** One-time code access via GitHub invite or download

## 6. What Is NOT Charged Separately

- Provider invoices (AWS, Vercel, GitHub, Paystack) — client pays these directly
- Domain renewal — client pays registrar
- SSL (Let's Encrypt free) — no charge; paid SSL is pass-through
- Backup storage — client pays provider or is recharged at cost
- Course materials download — included in enrolment fee

## 7. Assumptions Requiring Validation

- Client/student willingness to pay a monthly management fee for Model B
- Competitive rates for managed infrastructure in Nigerian market
- Hourly rate for recovery assistance
- Whether clients prefer one-time setup fee vs ongoing retainer
- Kit/template pricing vs community subscription code access
