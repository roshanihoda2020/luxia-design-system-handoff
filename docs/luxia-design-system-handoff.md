# Luxia / Fancy Factory Design System Handoff

## Overview

This is the consolidated developer-ready Luxia / Fancy Factory handoff.

It merges official foundations and component specifications into canonical implementation files while preserving Fancy Factory rules already documented in this repository.

Do not redesign UI rules in code from this handoff package. Figma remains the visual and interaction source of truth.

## Source of truth

Primary files to use:
- tokens/luxia-design-system.css
- components/luxia-component-specs.json
- docs/luxia-design-system-handoff.md

Official raw foundation token file (keep for token reference):
- tokens/luxia-official-foundations.json

Figma remains source of truth for:
- exact component dimensions
- exact spacing inside components
- prototype interactions
- hover/click behavior
- overlays
- smart animations
- final visual QA

## Foundations

The canonical foundations in tokens/luxia-design-system.css include:

- Colors:
  - Primary #30214E
  - Primary Dark #281B41
  - Secondary Light #8F63EB
  - Terziary #96DBFB
  - Tertiary #96DBFB (English alias)
  - Background #FFFFFF
  - Surface Subtle #FAFDFF
  - Success #05AA3E
  - Warning/Error #F75050
- Typography:
  - Font family Nunito
  - Display/heading/body/label scales as documented
- Spacing scale:
  - 8, 12, 16, 24, 32, 40, 48px
- Radius scale:
  - 0, 4, 8, 12, 16, 24, 50%
- Grid:
  - Desktop screen 1920px
  - Content width 1640px
  - 12 columns
  - 24px gutter
  - 48px side margin
  - 48px top padding
- Shadows:
  - XS, SM, MD, LG, XL as documented in official foundations
- Logo and icon rules:
  - Keep original documented restrictions and naming conventions

### Gradients

The following gradient tokens were extracted from the official Colori.svg:

- --luxia-gradient-black-primary: linear-gradient(90deg, #000000 0%, #30214E 100%)
- --luxia-gradient-primary-secondary: linear-gradient(84.18deg, #30214E 38.5047%, #8F63EB 96.6756%)
- --luxia-gradient-secondary-tertiary: linear-gradient(90deg, #8F63EB 0%, #96DBFB 100%)

## Component families

The merged component spec file covers:
- Buttons and breadcrumbs
- Toggle
- Checkboxes and radio
- Tooltips
- Cards and tiles
- Dropdowns
- Inputs and forms
- Menu and sidebar
- Chat
- Badge
- Drag & Drop
- Progress indicators / Stepper
- PopUp & Overlay
- Tables
- Tabs

For each family, follow documented variants, states, anatomy, rules, and notes from Fancy Factory source pages.

## Interaction and prototype handoff checklist

Before production development, verify in Figma Dev Mode/source file:
- component dimensions and spacing
- hover, active, selected, disabled, and error behavior
- overlay and popup behavior
- click/tap flows and screen transitions
- smart animate settings
- chat and multi-step flow interactions
- final visual QA against Figma

## Developer usage

1. Import tokens/luxia-design-system.css in application entry points or component packages.
2. Use components/luxia-component-specs.json as implementation contract for variants/states/anatomy/rules.
3. Use tokens/luxia-official-foundations.json as the raw reference token map when needed.
4. Treat _archive as historical context only, not primary implementation source.

## Verification TODOs

- Some component pages mention Primary #5E77EB, while official Colors foundation defines Primary as #30214E.
- Do NOT replace #30214E with #5E77EB.
- Keep #30214E as official primary unless the Figma source or Fancy Factory confirms otherwise.
