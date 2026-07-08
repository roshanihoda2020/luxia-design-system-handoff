# Luxia / Fancy Factory Design System Handoff

This package includes the official Fancy Factory foundations and the original Luxia draft token files.

## Source of truth

Use these files as the primary foundation source of truth:

- `tokens/luxia-official-foundations.css`
- `tokens/luxia-official-foundations.json`
- `docs/official-foundations-summary.md`

For implementation, these official files define the foundation rules for:
- colors
- typography
- spacing
- radius
- grid
- shadows
- logo rules
- icon rules

## Legacy backup files (do not use as primary source)

Keep these files as draft/legacy backup references only:

- `tokens/luxia-tokens.css`
- `tokens/luxia-tokens.json`

## What this package contains

- `tokens/luxia-official-foundations.json`
  Official, framework-neutral foundation tokens.

- `tokens/luxia-official-foundations.css`
  Official CSS variables and utility mappings for foundation use.

- `docs/official-foundations-summary.md`
  Human-readable summary of official foundations and verification notes.

- `tokens/luxia-tokens.json`
  Legacy draft token backup (kept for history/comparison).

- `tokens/luxia-tokens.css`
  Legacy draft CSS token backup (kept for history/comparison).

- `components/component-inventory.md`
  Component checklist aligned with the official foundation sources.

## Important note

This package does not replace the Figma source file.  
Figma remains the visual and interaction source of truth for component-level details.

Before production development, verify in Figma Dev Mode:
- component states
- responsive behavior
- prototype interactions

## Recommended Figma organization

Create/keep these pages:

1. `00 Cover / Handoff`
2. `01 Foundations`
3. `02 Shared Components`
4. `03 Application Components`
5. `04 Prototype Flows`
6. `05 Developer Notes`
