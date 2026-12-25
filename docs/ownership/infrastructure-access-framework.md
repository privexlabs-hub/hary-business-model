# Infrastructure Access Framework — Hary

**Document ID:** DOC-OWN-003  
**Version:** 1.0  
**Status:** Draft — pending validation  
**Owner:** Cybersecurity Architect / DevOps & Cloud Infrastructure Engineer

---

## 1. Principle of Least Privilege

Hary receives the minimum access needed to do the job, for the minimum time needed. Access is granted per project phase and revoked when no longer needed.

For students/buyers: Hary grants repo access per plan tier. Students can clone, fork, and modify code they paid for. Hary retains IP but does not restrict legitimate use.

## 2. Access Request Process

1. **Request:** Hary identifies required access (repository, hosting, DNS, payment API).
2. **Client grants:** Client invites Hary using their own account (not Hary creating it).
3. **Record:** Access is logged in the asset register (see DOC-OWN-006).
4. **Time-box:** Access expires at project milestone or 90 days, whichever is sooner.
5. **Review:** Quarterly access review removes stale access.

## 3. Code Access Process (Education/Kits)

1. **Customer purchases** kit, template, tutorial, or enrolls in bootcamp/career track.
2. **Hary provisions access:** GitHub repo invite OR secure download link, based on plan.
3. **Customer receives** repo access or download credentials.
4. **Customer clones/downloads** — code is now in their possession.
5. **Access remains** active while subscription is active (community) or permanently (one-time purchase).

## 4. Credential Sharing Protocol

Never send credentials via email, WhatsApp, Slack, or plaintext.

| Method | When to Use | How |
|---|---|---|
| Password manager shared vault | API keys, database passwords | Share via 1Password/Bitwarden vault to client's vault |
| OAuth / SSO invite | GitHub, Vercel, AWS IAM | Client invites Hary email; no password shared |
| API key with scoped permissions | Payment gateway, email provider | Client generates key, shares via password manager |
| Temporary access token | Emergency incident response | Client generates, Hary uses, client revokes after |

## 5. Multi-Factor Authentication (MFA)

- All Hary-administered accounts must have MFA.
- MFA recovery codes are stored by the client/student, not Hary.
- If Hary sets up an account on behalf of a client (Model B), the client is given recovery codes at setup.
- SMS MFA is discouraged; authenticator app preferred.

## 6. Access Matrix by Delivery Model

| Resource | Model A (Client-owned) | Model B (Company-managed) |
|---|---|---|
| Domain registrar | Client owns; Hary viewer | Hary manages; client viewer |
| DNS | Client owns; Hary editor (temporary) | Hary manages; client viewer |
| Cloud/hosting | Client owns; Hary developer | Hary operates; client billing viewer |
| GitHub repo (client project) | Client owns; Hary collaborator | Hary maintains; client admin |
| GitHub repo (kit/tutorial) | Hary owns; customer invited per plan | Hary owns; customer invited per plan |
| Payment gateway | Client owns; Hary no access | Client owns; Hary no access |
| Email (business) | Client owns; Hary none | Client owns; Hary none |
| Transactional email | Client owns; Hary editor (DNS) | Client owns; Hary editor (DNS) |
| Backups | Client owns; Hary runs | Hary runs; client restores |

## 7. Access Revocation

When a project ends or a developer leaves Hary:

1. Client removes Hary from GitHub, hosting, DNS, and all accounts.
2. Hary rotates or revokes any API keys they held.
3. Hary deletes local copies of client code and credentials.
4. Access revocation is logged in the asset register.

**For students:** Hary does not revoke access to code a student paid for unless there is cause (fraud, violation of terms) and a refund is issued.

## 8. Assumptions Requiring Validation

- Client/student IT literacy for managing invitations and MFA
- Provider support for granular roles (some platforms only have Owner/Admin/Viewer)
- Legal validity of access agreements under Nigerian law
- GitHub private repo invite limits for free-tier accounts
