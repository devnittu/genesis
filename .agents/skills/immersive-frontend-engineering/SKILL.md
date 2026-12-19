---
name: immersive-frontend-engineering
description: Use when architecting and implementing the immersive anime website in React and TypeScript, including scene composition, reusable components, navigation, responsive layouts, forms and integration with an existing backend.
---

# Immersive frontend engineering

## Start with repository reconnaissance
Inspect package files, routes, source tree, styles, existing APIs, tests, assets and Git status before editing. Preserve working architecture unless there is a documented reason to change it.

## Architecture
Separate:
- Story content/data.
- Scene and chapter composition.
- Character rendering.
- Motion controllers.
- Reusable UI.
- Forms and API integration.
- Asset loading.
- Navigation and accessibility.

Avoid a giant page component and avoid unnecessary abstractions.

Use typed data for chapters, domains, prizes, FAQs and sponsor tiers. Unknown content must be represented as explicit placeholders.

## Experience design
- The story should feel continuous, but every chapter must be independently reachable.
- Keep an accessible conventional navigation fallback.
- Provide skip/back/replay controls where appropriate.
- Keep event facts visible and easy to scan.
- Use real buttons and links with correct semantics.
- Ensure every CTA has a real action or a clear disabled/coming-soon state.

## Required event facts
Prize pool is ₹60,000:
- ₹25,000 first.
- ₹15,000 second.
- ₹10,000 third.
- ₹5,000 Best Social Impact.
- ₹5,000 second special award, with title configurable pending organiser confirmation.

Timeline and registration: COMING SOON.
Do not invent official domains, dates, venue, rules, sponsors, jury or contacts.

## Forms
Sponsor enquiry fields:
- Organisation/company.
- Contact name.
- Email.
- Phone.
- Sponsorship interest.
- Message.

Implement client validation, pending, success and error states. Inspect the existing backend before integration. Never display success unless the server confirms success. If no endpoint exists, provide an explicit integration boundary and honest fallback.

## Responsive design
Design deliberately for desktop, tablet and mobile. Do not only shrink desktop.
- Recompose character placement.
- Reduce background complexity.
- Replace hover-only interactions with touch-friendly controls.
- Avoid horizontal overflow.
- Preserve readable content and reachable navigation.

## Code quality
- Strict, useful TypeScript types.
- Reusable design tokens.
- Clear component boundaries.
- No hardcoded secrets.
- No fake APIs.
- No dead controls.
- No broken links.
- No unnecessary packages.
- Keep existing backend contracts intact.
