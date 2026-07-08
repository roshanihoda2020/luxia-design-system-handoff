# Luxia / Fancy Factory Component Specs — Batch 01

This batch adds official component documentation extracted from the Fancy Factory design-system pages.

## Included component families

- Buttons and breadcrumbs
- Toggle
- Checkboxes and radio
- Tooltips
- Cards and tiles
- Dropdowns
- Inputs and forms
- Menu and sidebar
- Chat components

## Important source-of-truth rule

The official foundation files remain the source for colors, typography, spacing, radius, grid, shadows, logo rules, and icon rules:

- `tokens/luxia-official-foundations.css`
- `tokens/luxia-official-foundations.json`
- `docs/official-foundations-summary.md`

These component specs add usage rules, variants, states, anatomy, and interaction expectations.

## Important verification TODO

Some component pages mention `Primary #5E77EB`, while the official Colors page defines Luxia Primary as `#30214E`.

Do not guess this in code. Keep a TODO and verify in Figma/Fancy Factory source before final implementation.

## Component summary

### Buttons
Variants include primary, secondary, tertiary, only icon, chat, alert, back, and secondary icon.  
States include default, hover, disabled, and active.  
Only-icon buttons must have tooltips.

### Breadcrumbs
Labels can be active or inactive.  
Inactive labels are clickable. Active labels show current location.

### Toggle
Binary on/off only.  
Change is immediate.  
Always needs a descriptive label.

### Checkbox
Multiple independent selection.  
Variants are selected/unselected plus with/without label.

### Radio
Single exclusive selection.  
Variants are selected/unselected plus with/without label.

### Tooltips
Families include data source, document, project dashboard, VA, insights, and chat-specific Variant5.  
Tooltips must be contextual and not hide critical information.

### Cards and tiles
Variants include Card with CTA, Card last action, Card light, Info tile, and Tile project.  
Anatomy: header, body, actions, indicators.  
One card = one entity.

### Dropdowns
Variants include base dropdown, searchable dropdown, and slim dropdown.  
Use radio for fewer than five options where possible.  
Use search dropdown for many options.

### Inputs and forms
Variants include text input, search, and select/dropdown.  
States include default, suggestion, filled, error, and disabled.  
Errors must have clear messages.

### Menu and sidebar
Composed of sidebar badge, nav item, avatar, and full sidebar.  
Sidebar is always present and active item must be highlighted.

### Chat
Composed of constellation bar, VA info, chat input bar, and response-type dropdown.  
The AI context must always remain visible.
