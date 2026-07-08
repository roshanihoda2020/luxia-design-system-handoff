# Luxia / Fancy Factory Component Specs — Batch 02

This batch adds the remaining application component documentation extracted from Fancy Factory design-system pages.

## Included component families

- Badge
- Drag & Drop
- Progress indicators / Stepper
- PopUp & Overlay
- Tables
- Tabs

## Source-of-truth rule

The official foundation files remain the source for colors, typography, spacing, radius, grid, shadows, logo rules, and icon rules:

- `tokens/luxia-official-foundations.css`
- `tokens/luxia-official-foundations.json`
- `docs/official-foundations-summary.md`

These component specs add usage rules, variants, states, anatomy, and interaction expectations for the remaining application components.

## Component summary

### Badge
Badges communicate state, category, or selection.  
The Badge component has variants based on `Selected` and `Icon`.  
Badge informational is a standalone contextual-information badge.

### Drag & Drop
Upload area with two variants:
- Default
- Compact

States:
- Default
- Uploaded
- Error

Always specify accepted formats and provide explicit error messages.

### Progress indicators / Stepper
Stepper is used in multi-step flows such as Galaxy, Constellation, Data source, and Virtual assistant creation.

States:
- Completed
- Active
- Not reached

Rules:
- Maximum 5 steps
- Labels always present
- Only completed steps are navigable

### PopUp & Overlay
Types:
- Informational
- Default
- Creation popup
- Screen overlay

Anatomy:
- Header
- Body
- Footer
- Backdrop

Do not stack popups. Use a multi-step overlay with Stepper for complex flows.

### Tables
Anatomy:
- Column header
- Data row
- Cell
- CTA column

Rules:
- Sort by most relevant column
- Always handle empty state
- Row actions belong consistently on the right
- Long text is truncated and completed with tooltip

### Tabs
Luxia uses seven tab families:
- Constellation tabs
- Constellation PDF tabs
- Galaxy tabs
- Data source tabs
- Slim tabs
- Users tabs
- Filter tabs

Rules:
- Use the correct family for the context
- Maximum 7 tabs per group
- One selected tab per group
- Short descriptive labels
