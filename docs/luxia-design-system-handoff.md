# Luxia Design System Handoff

## Purpose

This document defines the implementation baseline for the Luxia design system handoff.

Use these files as canonical references:
- tokens/luxia-design-system.css
- components/luxia-component-specs.json
- developer-starter/LuxiaComponents.tsx

The preview in preview/index.html is a visual QA board for implementation checks.

## Foundations

The canonical foundation layer includes:
- Color tokens and gradients
- Typography scale and weights
- Spacing scale
- Radius scale
- Layout grid values
- Shadow scale and elevation rules

Key button foundation values (from inspect-aligned tokens):
- min-width: 170px
- padding: 12px 20px
- gap: 8px
- border width: 2px
- radius: 24px

## Button Rules

Button base structure:
- display: flex
- min-width: 170px
- padding: 12px 20px
- justify-content: center
- align-items: center
- gap: 8px
- border-radius: 24px
- border: 2px solid
- box-sizing: border-box

Variants:
- Primary: gradient fill, white text, transparent border, soft elevation
- Secondary: white background, purple text, 2px purple border
- Tertiary: text action, transparent, no border, no shadow, auto width
- Only icon: 30x30, radius 6, white background, purple border, purple icon
- Chat/microphone: 48x48, radius 24, gradient background, white icon
- Success: #05AA3E
- Danger: #F75050
- Back: text/icon navigation style, no pill background
- Secondary icon: standard pill with icon and standard width behavior
- Tertiary danger: destructive text action

## Interaction Rules

Default, hover, active, and disabled states must be represented for button variants.

Interaction constraints:
- Disabled is not clickable and must include a reason in UX copy.
- Only icon actions require tooltip support and an aria-label.
- Hover and active previews use existing class conventions in CSS.

Button state guidance:
- Default: baseline component style.
- Hover: stronger elevation and subtle lift.
- Active: pressed state with lower elevation and slight downward movement.
- Disabled: pale opacity, no shadow, not clickable.

## Breadcrumb Rules

Breadcrumb behavior:
- Inactive breadcrumb labels are clickable links.
- Active breadcrumb label is not clickable.
- Active breadcrumb uses aria-current="page".

## React Handoff File

The handoff starter in developer-starter/LuxiaComponents.tsx includes:
- Reusable LuxiaButton component
- Variant and state mapping to canonical CSS classes
- Inline SVG icon exports for common button patterns
- Usage examples for primary, secondary, tertiary, icon, chat, success, danger, back, and secondary icon

Implementation guidance:
- Reuse CSS classes from tokens/luxia-design-system.css.
- Avoid inline styling on button components.
- Keep the React starter aligned with token and class names from the CSS source.

## Implementation Note: Primary Color Conflict

One source page references #5E77EB, while official foundations and core button styling use #30214E with #8F63EB gradients.

Treat this as an implementation note for confirmation with source design files.
Do not change canonical primary tokens without confirmed source alignment.

## Verification Checklist

Keep this checklist in documentation, not in the visible preview board.

- CSS source loaded correctly from tokens/luxia-design-system.css.
- Colors and gradients match canonical tokens.
- Typography, spacing, radius, grid, and shadow foundations are represented.
- Button variants and states are represented.
- Breadcrumb interaction rules are represented.
- Components use canonical Luxia classes.
- No legacy CSS import is used.
