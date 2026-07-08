# Luxia / Fancy Factory Component Inventory

This is the component inventory to give to the developer and to use as your Figma cleanup checklist.

## Canonical implementation files

Use these files as the primary implementation source:
- `tokens/luxia-design-system.css`
- `components/luxia-component-specs.json`
- `docs/luxia-design-system-handoff.md`

Keep `tokens/luxia-official-foundations.json` as the official raw foundation-token reference.

Archived split files are kept in `_archive/` for history only and are not primary implementation sources.

## Documentation status

Documented component families:
- Buttons and breadcrumbs
- Toggle
- Checkboxes and radio
- Tooltips
- Cards and tiles
- Dropdowns
- Inputs and forms
- Menu and sidebar
- Chat components
- Badge
- Drag & Drop
- Progress indicators / Stepper
- PopUp & Overlay
- Tables
- Tabs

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
