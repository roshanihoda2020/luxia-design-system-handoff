# Luxia / Fancy Factory Design System Handoff

This repository provides a clean developer base for Luxia component implementation.

## Core Handoff Files

- tokens/luxia-design-system.css
- components/luxia-component-specs.json
- docs/luxia-design-system-handoff.md

These files define the canonical foundations, component rules, variants, and interaction behavior for implementation.

## Preview

The visual handoff board is in preview/index.html.

1. Open preview/index.html directly in a browser, or
2. Open it with a local static server.

The HTML preview is intended for visual QA and implementation alignment.
Verification details and implementation checks are maintained in docs/luxia-design-system-handoff.md.

## React Usage

The React starter file provides reusable component examples for development.

- Import LuxiaButton from developer-starter/LuxiaComponents.tsx.
- Use the existing Luxia CSS classes as the styling source.
- Keep tokens/luxia-design-system.css as the CSS source of truth.

Example:

```tsx
import { LuxiaButton } from "./developer-starter/LuxiaComponents";
```

## Foundation References

Official foundation references are preserved in:

- tokens/luxia-official-foundations.json
- docs/official-foundations-summary.md

## Repository Notes

- _archive/ is historical context only.
- Keep the primary color conflict as an implementation note in docs/specs: some source pages reference #5E77EB while official foundations and core components use #30214E.
