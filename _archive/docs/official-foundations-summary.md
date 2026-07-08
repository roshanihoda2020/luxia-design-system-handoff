# Luxia / Fancy Factory — Official Foundations Added

This update adds the official foundation layer from the Fancy Factory design-system PDFs.

## Source-of-truth policy

The official foundation files are the primary source of truth:
- `tokens/luxia-official-foundations.css`
- `tokens/luxia-official-foundations.json`
- `docs/official-foundations-summary.md`

Use these official files for colors, typography, spacing, radius, grid, shadows, logo rules, and icon rules.

The legacy files below are draft backups only (kept for reference/history):
- `tokens/luxia-tokens.css`
- `tokens/luxia-tokens.json`

## Added from the PDFs

### Colors
- Brand: Primary, Primary Dark, Secondary Light, Terziary
- Text: Black, Breadcrumbs, Data Yellow
- Surfaces: Background, Surface Subtle
- Feedback: Success, Warning/Error
- Purple scale: SL70 → SL10
- Blue scale: T70 → T10

### Typography
- Official font: Nunito
- Display / H1: 40px ExtraBold
- Heading / H2: 32px Bold
- Heading / H3: 24px Bold
- Heading / H4: 20px SemiBold
- Body Large: 18px Regular
- Body Medium: 16px Regular
- Body Small: 14px Regular
- Placeholder: 14px Italic
- Label / Caption: 12px SemiBold

### Spacing
- 8pt scale: 8, 12, 16, 24, 32, 40, 48px

### Radius
- none 0px
- xs 4px
- sm 8px
- md 12px
- lg 16px
- xl 24px
- full 50%

### Grid
- Desktop: 1920px screen
- Content width: 1640px
- 12 columns
- 24px gutter
- 48px side margin
- 48px top padding

### Shadows
- XS: 0 1 2 / 5%
- SM: 0 2 8 / 8%
- MD: 0 4 16 / 10%
- LG: 0 8 24 / 12%
- XL: 0 16 48 / 16%

### Logo
- Standard logo
- Icon-only version
- White logo on primary/colored background
- Clear space equal to the height of the X
- Do not deform, recolor, add effects, or rotate

### Icons
- Vuesax UIX Icons Set
- Style: Linear
- Keep original Vuesax names

## Important verification note

The Logo PDF mentions a primary background value `#5E77EB`, while the Colors PDF defines the Luxia primary as `#30214E`.
Do not resolve this blindly in code. Confirm in the Figma file or with Fancy Factory.
