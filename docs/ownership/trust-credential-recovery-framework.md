# Trust, Credential & Recovery Framework — Hary

**Document ID:** DOC-OWN-004  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Cybersecurity Architect / Legal & Technology Risk Analyst

---

## 1. Trust Model

Trust is not assumed. It is established through:

- Written contracts defining ownership, access, and liability
- Technical controls (MFA, least privilege, audit logs)
- Transparent pricing (no hidden fees)
- Documented handover and recovery procedures
- Client/student-owned assets at all times

Hary does not ask clients to "trust us." We ask clients to verify ownership and access at every stage.

## 2. Credential Lifecycle

| Stage | Action | Responsible |
|---|---|---|
| Creation | Client creates account with business email | Client |
| Storage | Client saves in password manager | Client |
| Sharing | Client shares scoped access via password manager vault | Client |
| Rotation | Client rotates after contractor leaves | Client |
| Revocation | Client removes access at contract end | Client |
| Recovery | Client uses recovery codes to regain access | Client |

Hary never creates credentials for client-owned accounts. Hary never stores client credentials in plaintext.

## 3. Recovery Access (Dead Man's Switch for Non-Technical Owners)

If Hary becomes unavailable (business closure, developer leaves, illness):

1. Client uses recovery codes saved during onboarding (DOC-OWN-002 Step 9).
2. Client logs into each account directly.
3. Client removes Hary access and adds new support if needed.
4. Client exports source code from GitHub.
5. Client exports database backups from hosting.
6. Client updates DNS if moving hosting.

**Hary provides:** A "Recovery Pack" at project handover containing:
- List of all accounts created and where they live
- Instructions for recovering each account
- Contact information for each provider's support
- Template for revoking Hary access

## 4. If Hary Ceases Operations

1. All client repositories remain in client-owned GitHub accounts.
2. All client data remains in client-owned cloud accounts.
3. All client domains remain registered to clients.
4. Client can hire any developer to continue work.
5. Hary's role ends; no software license or access is required to run what we built (for custom development under Full IP Transfer).

**For students/buyers:** Code purchased via kit/template/tutorial remains accessible via the GitHub invite or downloaded ZIP. Hary ceasing operations does not revoke already-granted repo access.

## 5. Contractual Trust Anchors

Every Hary contract includes:

- **Ownership clause:** Client/student owns domain, code, data, infrastructure accounts.
- **Access clause:** Client controls who has access; Hary access is revocable at will.
- **Handover clause:** On contract end, Hary delivers full handover package within 14 days.
- **Code access clause:** Students/buyers who pay for code receive repo access or download; Hary does not revoke without cause and refund.
- **Non-disparagement:** Hary will not disparage client or interfere with their new provider.
- **Confidentiality:** Hary protects client data and credentials.
- **Liability cap:** Limited to fees paid for the specific project (standard).

## 6. Credibility Signals (Not Fabricated)

Hary does not publish fake testimonials, fake client logos, or invented certifications. Credibility is established through:

- Real, anonymised case studies shared during discovery
- References from past clients (with permission)
- Transparent pricing published on the website
- Clear contracts with no hidden fees
- Demonstrated delivery methodology (see DOC-OPS-001)

## 7. Assumptions Requiring Validation

- Client/student ability to store recovery codes securely (physical safe, password manager)
- Legal enforceability of handover clauses in all target jurisdictions
- Provider recovery process speed (some registrars take days to verify identity)
- GitHub's policy on transferring repo access when the inviting organisation ceases to exist
