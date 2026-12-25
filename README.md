# Hary — Software Engineering, AI & Education Platform

A complete commercial ecosystem for a software engineering, AI, education, and community company serving Nigerian, African and international clients.

## What This Is

Not a conventional agency website. Hary is a full business platform that lets the company:

- **Build software** — websites, custom software, AI agents, automation, infrastructure
- **Teach skills** — workshops, courses, bootcamps, career tracks (everything we build, we teach)
- **Community access** — paid membership with mentorship, events, kit discounts
- **Kits & resources** — templates, starters, boilerplates, AI prompt libraries
- **Business audit** — strategy sessions, operations audits, NDPA compliance audits
- **Transparent pricing** — one-time + recurring + usage-based + 12/36-month TCO, all visible up front

## Repository Structure

```
/docs                          # Planning & specification documents
  /business                    # Business model, revenue model, target markets, partnership model
  /research                    # Market research, competitor benchmark, infrastructure cost benchmark, pricing assumptions
  /catalogue                   # Master service catalogue + 8 category service docs
  /pricing                     # Pricing methodology + 9 pricing docs (incl. education, community, audit)
  /operations                  # 8 SOPs (project delivery, education enrolment, maintenance, incident response, backup, security, handover, change management)
  /legal                       # 4 requirement docs (ownership, data protection/NDPA, service agreement, SLA)
  /technical                   # Architecture, database schema, API docs, deployment, security, disaster recovery
  /product                     # PRD, user journeys, acceptance criteria, release roadmap
  /ownership                   # Digital asset ownership, client/student onboarding,
                               # infrastructure access, trust & recovery, audit framework,
                               # provider management, asset pricing

/app                           # Next.js 16 + TypeScript + Tailwind application
  /app                         # App Router pages (public site, service catalogue, pricing, education, community)
  /components                  # UI components (navigation, design system)
  /lib                         # Service catalogue data & pricing engine
  /api                         # API routes (enquiries)
```

## Key Features

- **Public website**: Home, Services (listing + category + detail pages), Pricing, Education, Community, How We Work, Portfolio, Resources, About, Contact
- **Pricing engine**: 5-step configurator supporting fixed, starting, custom, hourly, milestone, subscription, usage-based, per-user, per-agent, per-workflow, per-integration, infrastructure pass-through, hybrid, installment, and tiered access pricing
- **NGN/USD billing** with date-versioned exchange rate
- **Estimates show** one-time implementation, monthly recurring, annual renewals, usage-based charges, third-party costs, exclusions, assumptions, and 12- & 36-month total cost of ownership
- **Enquiry submission**: No registration required; full configuration preserved via API
- **Education enrolment**: Course selection with installment options
- **Community membership**: Basic (₦2,500/mo), Pro (₦7,500/mo), Enterprise (₦25,000/mo) tiers
- **All prices**: Marked as estimates requiring validation; no invented market research or supplier prices

## Technology Stack

- Next.js 16 (App Router), TypeScript, Tailwind CSS 4
- PostgreSQL + Prisma (schema in `/docs/technical/database-schema.md`)
- Modular monolith architecture (no microservices without demonstrated need)

## Getting Started

```bash
cd app
npm install
npm run dev
# Open http://localhost:3000
```

## Important Notes

- All market-facing prices are **estimates**, not guaranteed quotations
- Placeholder NGN/USD exchange rate (₦1,500 = $1) requires validation before issuing formal quotes
- GitHub push requires authentication: use a Personal Access Token or SSH

## License

All rights reserved. Hary.
