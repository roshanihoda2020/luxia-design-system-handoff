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
  - Font family: Nunito
  - Font weights: Regular 400, SemiBold 600, Bold 700, ExtraBold 800
  - Display / H1: 40px, Nunito ExtraBold, weight 800
  - Heading / H2: 32px, Nunito Bold, weight 700
  - Heading / H3: 24px, Nunito Bold, weight 700
  - Heading / H4: 20px, Nunito SemiBold, weight 600
  - Body Large: 18px, Nunito Regular, weight 400
  - Body Medium: 16px, Nunito Regular, weight 400
  - Body Small: 14px, Nunito Regular, weight 400
  - Label placeholder: 14px, Nunito Italic, weight 400
  - Label / Caption: 12px, Nunito SemiBold, weight 600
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

### Grids & Spacing (official: Grids & Spacing.svg)

Il sistema di spaziature di Luxia e basato su una scala a 8pt. Tutti i valori di padding, gap e margin seguono multipli di 8 per garantire coerenza visiva e facilita di implementazione.

Spacing tokens:
- --luxia-space-xs: 8px
- --luxia-space-sm: 12px
- --luxia-space-md: 16px
- --luxia-space-lg: 24px
- --luxia-space-xl: 32px
- --luxia-space-2xl: 40px
- --luxia-space-3xl: 48px

Spacing semantics:
- space/xs = 8px = Gap tra elementi strettamente correlati
- space/sm = 12px = Spaziatura leggera tra elementi correlati
- space/md = 16px = Gap standard tra elementi dello stesso gruppo
- space/lg = 24px = Spaziatura tra gruppi di elementi correlati
- space/xl = 32px = Separazione tra sezioni dello stesso componente
- space/2xl = 40px = Spaziatura tra sezioni principali di una pagina
- space/3xl = 48px = Padding delle aree principali e container

Radius tokens:
- --luxia-radius-none: 0px
- --luxia-radius-xs: 4px
- --luxia-radius-sm: 8px
- --luxia-radius-md: 12px
- --luxia-radius-lg: 16px
- --luxia-radius-xl: 24px
- --luxia-radius-full: 50%

Radius semantics:
- None / 0px = Nessun arrotondamento
- XS / 4px = Elementi molto piccoli
- SM / 8px = Input, badge, chip
- MD / 12px = Card, pannelli, modali
- LG / 16px = Container principali
- XL / 24px = Overlay, sheet
- Full / 50% = Bottoni, pill, avatar

Layout grid tokens:
- --luxia-layout-screen-desktop: 1920px
- --luxia-layout-content-width: 1640px
- --luxia-layout-columns: 12
- --luxia-layout-gutter: 24px
- --luxia-layout-margin-lateral: 48px
- --luxia-layout-padding-top: 48px

### Ombre (official: Ombre.svg)

Le ombre del design system di Luxia sono costruite su una scala progressiva di elevazione. Ogni livello comunica la gerarchia visiva dei componenti - da superfici piatte a elementi flottanti come modali e tooltip.

Shadow tokens:
- --luxia-shadow-xs: 0 1px 2px rgba(48, 33, 78, 0.05)
- --luxia-shadow-sm: 0 2px 8px rgba(48, 33, 78, 0.08)
- --luxia-shadow-md: 0 4px 16px rgba(48, 33, 78, 0.10)
- --luxia-shadow-lg: 0 8px 24px rgba(48, 33, 78, 0.12)
- --luxia-shadow-xl: 0 16px 48px rgba(48, 33, 78, 0.16)

Shadow semantics:
- shadow/xs = 0, 1, 2 · 5% = Bordi sottili, input, card piatte
- shadow/sm = 0, 2, 8 · 8% = Card, bottoni, elementi secondari
- shadow/md = 0, 4, 16 · 10% = Dropdown, popover, pannelli
- shadow/lg = 0, 8, 24 · 12% = Modali, dialog, overlay principali
- shadow/xl = 0, 16, 48 · 16% = Tooltip, notifiche flottanti

Shadow usage rules:
- Use only one shadow level per element.
- Do not stack multiple shadows on the same component.
- Do not use shadows as decoration.
- Shadows communicate elevation, not style.
- On white backgrounds use XS and SM.
- On grey or colored backgrounds prefer border or stronger elevation.

### Button Foundation Rules

Button foundation rules are extracted from Grids & Spacing.svg and Ombre.svg.

Button foundation variables:
- --luxia-button-height-md: 46px
- --luxia-button-width-md: 170px
- --luxia-button-padding-y: var(--luxia-space-xs)
- --luxia-button-padding-x: var(--luxia-space-lg)
- --luxia-button-gap: var(--luxia-space-xs)
- --luxia-button-border-width: 2px
- --luxia-button-radius: var(--luxia-radius-button)
- --luxia-button-icon-size-sm: 30px
- --luxia-button-icon-radius-sm: 6px
- --luxia-button-chat-size: 48px
- --luxia-button-chat-radius: 24px
- --luxia-button-shadow-default: var(--luxia-shadow-xs)
- --luxia-button-shadow-hover: var(--luxia-shadow-sm)
- --luxia-button-shadow-elevated: var(--luxia-shadow-md)

Button rules:
- Buttons use 24px radius.
- Cards use 16px radius.
- Primary button uses the primary-to-secondary gradient.
- Secondary buttons are outline buttons with purple border.
- Success buttons use #05AA3E.
- Alert buttons use #F75050.
- Tertiary buttons are text/underline actions, not filled cards.
- Icon buttons follow the same 24px radius system.
- Disabled states must be visibly pale and low emphasis.
- Use only one shadow level per button state.

TODO:
- Button structure is matched from Fancy Factory screenshot. Final pixel-exact dimensions should be confirmed with Bottoni.svg / Figma Dev Mode.

## Bottoni (official: Buttons.svg, Bottoni.pdf, Note e documentazione.pdf)

Buttons are the main interactive elements of Luxia. Each variant communicates a different priority level and must be used consistently.

Variant meanings:
- Primary: main action, use once per context.
- Secondary: supporting or alternative action.
- Tertiary: low-emphasis text action.
- Only icon: fast recognizable action and must always have a tooltip.
- Chat / microphone: dedicated action for conversational UI.
- Active (success): confirmed positive action state using #05AA3E.
- Secondary icon: alternative action with directional icon.
- Back: text-style navigation action.
- Alert: destructive or warning action using #F75050.
- Tertiary alert: low-emphasis destructive text action.
- Tertiary alert underlined: emphasized destructive text action.

State meanings:
- Default: baseline presentation.
- Hover: actionable and elevated feedback.
- Disabled: unavailable action with low emphasis and required explanatory reason.
- Active: engaged/pressed state.

Rules:
- Primary should be used once per context.
- Secondary is the supporting alternative.
- Only icon requires tooltip support.
- Chat variant is only for conversational workflows.
- Disabled buttons must explain why the action is unavailable.
- Danger/alert actions use #F75050.

Button interactions:
- Default: available state.
- Hover: immediate visual feedback.
- Disabled: not clickable; always communicate why unavailable.
- Active: success/active action state.
- Only icon: must include tooltip.
- Breadcrumb inactive labels are clickable.
- Breadcrumb active label is not clickable and uses aria-current="page".

Color conflict TODO:
- Note e documentazione.pdf mentions Primary #5E77EB, but Colori.pdf and Buttons.svg confirm the working primary system as #30214E / #8F63EB.
- Keep #5E77EB only as a verification TODO and do not switch primary tokens without explicit source confirmation.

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
