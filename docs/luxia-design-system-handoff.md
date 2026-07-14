# Luxia Design System Handoff

## Purpose

This document defines the Luxia V2 implementation baseline used by both design and development.

Canonical implementation files:
- tokens/luxia-design-system.css
- tokens/luxia-official-foundations.json
- components/luxia-component-specs.json
- developer-starter/LuxiaComponents.tsx

The preview in preview/index.html is a visual QA board, not the canonical source.

## Token Architecture

The token model is structured in one canonical entry point (tokens/luxia-design-system.css) with layered naming:

1. Primitive tokens
- colors
- spacing
- radius
- shadows
- z-index

2. Semantic tokens
- background/surface
- text
- border
- feedback
- interaction states
- typography roles

3. Component tokens
- button
- input
- menu
- dialog
- drawer
- table

Legacy aliases are retained where needed for backward compatibility.

## Canonical Luxia V2 Foundations

Approved values are implemented exactly:

- Primary: #30214E
- Primary dark: #281B41
- Secondary: #8E63EB
- Tertiary: #96DBFB
- Purple 60: #7652C4
- Success: #05AA3F
- Error: #F75050

Gradients:
- Button: linear-gradient(87.081deg, #30214E 45.623%, #8E63EB 112.38%)
- Primary: linear-gradient(84.18deg, #30214E 38.5%, #8E63EB 96.68%)
- Navigation: linear-gradient(180deg, #1C1336 0%, #110B24 45%, #080512 100%)
- Secondary to tertiary: linear-gradient(90deg, #8E63EB 0%, #96DBFB 100%)

Shadows:
- xs: 0 1px 2px rgba(0, 0, 0, 0.05)
- sm: 0 2px 8px rgba(0, 0, 0, 0.08)
- md: 0 4px 16px rgba(0, 0, 0, 0.10)
- lg: 0 8px 24px rgba(0, 0, 0, 0.12)
- xl: 0 16px 48px rgba(0, 0, 0, 0.16)

Interaction state colors:
- hover
- secondary04
- secondary08
- error06
- error07
- menuHover

## Typography

Typeface: Nunito.

Semantic role classes are available to avoid repeated hardcoded typography:
- display
- heading-xl
- heading-lg
- heading-md
- body-lg
- body-md
- body-sm
- label-md
- label-sm
- caption
- overline
- button-md
- button-sm
- breadcrumb

## Component Coverage

### Buttons

Implemented variants:
- primary
- secondary
- outline
- ghost
- destructive
- link/text
- icon-only
- toolbar
- compact
- pill

Implemented states:
- default
- hover
- pressed
- focus-visible
- disabled
- loading
- selected

Rules:
- Base outlined baseline keeps min-width 170px, 12px 20px padding, gap 8px, radius 24px, border 2px.
- Do not apply min-width 170px to compact, toolbar, table-action, or icon-only buttons.

### Inputs and Forms

Shared classes support:
- text input
- textarea
- search/select trigger styles
- label
- helper text
- validation message
- read-only
- disabled

States:
- default
- hover
- focus
- filled
- error
- disabled
- read-only

### Menus and Overlays

Shared menu pattern classes are available for:
- action menu
- overflow menu
- context menu
- select/dropdown menu
- destructive menu item
- divider

Overlay primitives include:
- dialog
- manager dialog
- popup
- drawer / preview drawer
- overlay z-index hierarchy

Tooltip pattern is standardized for placement, width, typography, and z-index.

### Badges and Tables

Badges include semantic variants for:
- selected/status/type
- success
- error
- warning
- information
- inactive

Tables support shared visual states:
- hover row
- selected row
- invalid row
- truncation helper

## Accessibility Behavior

Design-system classes support:
- focus-visible styles
- icon-only action labeling requirements
- readable disabled states
- semantic destructive styling
- keyboard focus visibility across buttons, links, inputs, textareas, selects, and menu items

## Interaction Guidance

Menu and overlay behavior should follow shared patterns:
- open via real interactive trigger
- close on outside click and Escape
- close menu before opening next overlay
- keep overlay layering within design-system z-index tokens

## Verification Checklist

- Canonical token values match approved Luxia V2 values.
- Typography uses Nunito and semantic role tokens.
- Button variants/states are implemented with shared classes.
- Form and menu classes are reusable, not feature-local one-offs.
- Dialog/drawer/menu styling uses tokenized z-index hierarchy.
- Badge/table states rely on semantic tokens.
- No unrelated product pages were modified.
