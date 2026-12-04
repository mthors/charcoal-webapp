# Charcoal Manufacturer Website

A premium, cinematic, single-page website for an Indonesian charcoal
briquette manufacturer. The site presents the manufacturer, product
range, custom manufacturing, OEM/private-label packaging, quality
information, and a direct WhatsApp contact path.

## Project Documentation

Read these documents before implementation:

  -----------------------------------------------------------------------
  Document                            Purpose
  ----------------------------------- -----------------------------------
  `AGENTS.md`                         Mandatory agent rules, permissions,
                                      and workflow

  `DESIGN.md`                         Visual identity, layout, motion,
                                      interaction, and responsive
                                      standards

  `PRD.md`                            Product scope and functional
                                      requirements

  `TECHNICAL_ARCHITECTURE.md`         Proposed stack and implementation
                                      architecture

  `MILESTONES.md`                     Sequenced implementation plan and
                                      review gates

  `QA_AND_RELEASE.md`                 Testing, acceptance, and release
                                      checklist

  `CONTENT_AND_ASSET_GUIDE.md`        Brand inputs, verified content,
                                      photography, and media guidance
  -----------------------------------------------------------------------

## Non-Negotiable Repository Rule

**All Git operations are performed manually by the project owner.**

AI agents must not run Git commands or use Git interfaces. This includes
read-only commands such as `git status` and `git log`, as well as add,
commit, push, pull, branch, merge, rebase, stash, reset, tag, or any
other version-control operation.

See `AGENTS.md` for the full prohibition.

## Product Scope

V1 is one continuous page with anchor navigation. The primary contact
mechanism is a WhatsApp deep link.

There is no database, CMS, admin dashboard, authentication, inquiry
form, CRM, shopping cart, or checkout in V1.

## Proposed Stack

-   Next.js App Router
-   TypeScript
-   Tailwind CSS and CSS variables
-   GSAP + ScrollTrigger for complex motion
-   React Three Fiber / Three.js for selective, optional 3D
-   CSS transitions for simple interactions
-   Vercel as a proposed hosting option, subject to owner approval

See `TECHNICAL_ARCHITECTURE.md` for details.

## Getting Started

The exact commands depend on the scaffold and package manager selected
during M0.

1.  Read `AGENTS.md`.
2.  Inspect the existing project files and package manager.
3.  Confirm Node.js compatibility with the selected Next.js version.
4.  Install dependencies using the existing package manager.
5.  Inspect `package.json` scripts before running them.
6.  Start the development server using the project's configured script.

Do not create a second lockfile or mix package managers.

## Configuration Still Required

-   Company/brand name and logo.
-   Public website language.
-   Verified WhatsApp business number.
-   Actual product shapes and categories.
-   Confirmed OEM and packaging options.
-   Verified company and quality information.
-   Approved photography and visual assets.
-   Domain and hosting provider.

Use placeholders until the owner confirms these details.

## Implementation Workflow

Follow `MILESTONES.md` in order. Each milestone should be implemented
and reviewed before proceeding when an owner approval gate is specified.

## Deployment

Deployment is not automatic. The owner must approve the provider,
domain, final content, and production configuration. Do not deploy or
modify DNS without explicit authorization.

## Ownership

The project owner controls product decisions, final design approval,
business facts, credentials, deployment, and all Git operations.
