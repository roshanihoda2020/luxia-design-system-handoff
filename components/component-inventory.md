# Luxia / Fancy Factory Component Inventory

This is the component inventory to give to the developer and to use as your Figma cleanup checklist.

## Foundation source of truth

Use these files as the official source of truth for foundations:
- `tokens/luxia-official-foundations.css`
- `tokens/luxia-official-foundations.json`
- `docs/official-foundations-summary.md`

These official files must be used for:
- Colors
- Typography
- Spacing
- Radius
- Grid
- Shadows
- Logo rules
- Icon rules

Legacy backup only (do not use as primary source):
- `tokens/luxia-tokens.css`
- `tokens/luxia-tokens.json`

## Foundations
- Logo
- Icons
- Shadows
- Grid & spacing
- Colors
- Typography
- Radius
- Elevation / overlays

## Shared components
- Buttons
  - Primary
  - Secondary
  - Icon button
  - Disabled
  - Hover / active / loading states
- Toggles
- Tooltips
- Checkboxes & radio
- Dropdown
- Menu & sidebar
- Cards & tiles
- Inputs & forms
- Chat components

## Application components
- Tabs
- Drag & drop
- Tables
- Popups & overlays
- Badges
- Progress / advancement indicators

## Prototype / interaction handoff checklist
The prototype file must preserve:
- Blue prototype wires between frames
- Click/tap actions
- Hover interactions
- Overlay open/close behavior
- Smart animate settings
- Modal and drawer behavior
- Component-interaction variants
- Flow starting points

## Developer handoff status
Before sending to development, check:
- Each component has a clear name.
- Repeated UI elements are components, not detached random frames.
- Variants are grouped logically.
- Main states exist: default, hover, selected, disabled, error, loading.
- Colors and typography are saved as styles/variables.
- Icons are exportable SVGs.
- Important assets are exportable.
- Prototype flows are documented.
- Dev Mode shows reliable sizes, spacing, and CSS values.
