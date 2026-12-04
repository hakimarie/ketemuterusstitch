---
version: alpha
name: KetemuTerus
description: Shared visual-system baseline for KetemuTerus digital products. Product-specific experiences may extend this foundation without silently changing the core brand.
colors:
  primary: "#2563EB"
  secondary: "#22C55E"
  accent: "#F59E0B"
  background: "#FFFFFF"
  foreground: "#0F172A"
  surface: "#F8FAFC"
  border: "#E2E8F0"
  muted: "#64748B"
  on-primary: "#FFFFFF"
  on-secondary: "#0F172A"
typography:
  display:
    fontFamily: "Space Grotesk"
    fontSize: 2.5rem
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: -0.02em
  heading:
    fontFamily: "Inter"
    fontSize: 1.5rem
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: "Inter"
    fontSize: 1rem
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "JetBrains Mono"
    fontSize: 0.75rem
    fontWeight: 500
    lineHeight: 1.4
rounded:
  sm: 6px
  md: 12px
  lg: 20px
  full: 999px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  2xl: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    rounded: "{rounded.md}"
    padding: 12px
  button-secondary:
    backgroundColor: "{colors.secondary}"
    textColor: "{colors.on-secondary}"
    rounded: "{rounded.md}"
    padding: 12px
  card:
    backgroundColor: "{colors.background}"
    textColor: "{colors.foreground}"
    rounded: "{rounded.lg}"
    padding: 24px
  divider-rule:
    backgroundColor: "{colors.border}"
    height: 1px
    width: 100%
  secondary-text:
    textColor: "{colors.muted}"
  accent-highlight:
    backgroundColor: "{colors.accent}"
    textColor: "{colors.foreground}"
---

## Overview

KetemuTerus helps local businesses become easier to discover, earn trust, and grow. The visual identity should feel clear, capable, approachable, and practical—not like a generic enterprise dashboard.

This file is the shared baseline for coding agents. The token values above describe the current website implementation in `src/index.css`; they are a documented baseline, not permission to redesign every surface. Confirm a proposed brand change before replacing established tokens.

Product-specific experiences (for example, loyalty, POS, or internal tools) may define a documented theme extension. They should retain shared interaction principles and accessibility standards without forcing one product's palette onto another.

## Colors

Use primary blue for the main action and key interactive states. Green is a supporting success/positive color; amber is reserved for highlights and attention. Use the near-white surface and slate text colors to maintain readable hierarchy.

Do not use color as the only way to communicate status. Check text/background contrast, especially for small labels and disabled states. Never introduce a new one-off hex value when an existing token is appropriate.

## Typography

Use Space Grotesk for display-level emphasis, Inter for headings and body copy, and JetBrains Mono sparingly for compact technical labels or data identifiers. Preserve a clear hierarchy and comfortable reading line-height.

Avoid long all-caps paragraphs, excessive font-weight changes, and decorative type that reduces readability.

## Layout

Use a mobile-first layout. Keep content widths readable, align sections to a consistent container, and use the spacing scale rather than arbitrary margins. Avoid horizontal overflow at 320px and above.

Pages should have one clear primary action. Group related information into sections and cards only when the grouping improves scanning; do not turn every block into a card.

## Elevation & Depth

Prefer restrained borders and subtle elevation. Use depth to distinguish an interactive or raised surface, not as decoration on every element. Avoid heavy shadows, glassmorphism, and excessive gradients unless a specific product direction is approved.

## Shapes

Use the shared radius scale: small for controls, medium for buttons and compact surfaces, and large for major cards or panels. Keep shapes consistent within a page.

## Motion & Micro-interaction

Motion should clarify state changes and provide feedback. Use short, consistent transitions: approximately 150ms for immediate feedback and 220ms for standard state changes, with ease-out or ease-in-out timing. These values are implementation guidance, not exported design tokens. Respect reduced-motion preferences; never make essential content depend on animation. Avoid perpetual motion on primary content.

## Voice & Content Strategy

Write in natural, concise Indonesian by default for the Indonesian market. Prefer concrete benefits and familiar words over inflated claims, generic AI language, or unexplained jargon. Headings should help visitors understand the value quickly. Keep paragraphs short and scannable.

## Components

Reuse existing components and their established variants before creating new ones. Buttons must have clear primary, secondary, and disabled states. Forms need visible labels, useful validation, and keyboard support. Cards must preserve readable contrast and consistent spacing.

When changing a shared component, check every route that consumes it. Do not create a parallel component solely to bypass the design system.

## Do's and Don'ts

- Do read this file before implementing or restyling any UI.
- Do inspect the existing page and components before changing design tokens.
- Do preserve working responsive behavior, accessibility, analytics hooks, SEO metadata, and functional flows.
- Do validate desktop and mobile layouts after UI changes.
- Do document intentional product-specific theme extensions.
- Don't silently replace the current palette or typography.
- Don't redesign unrelated pages during a scoped task.
- Don't add decorative UI that obscures the main action.
- Don't claim a visual change is complete without checking the rendered result.
