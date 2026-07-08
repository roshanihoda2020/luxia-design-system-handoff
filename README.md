# Luxia / Fancy Factory Design System Handoff

This repository is consolidated into a clean, developer-ready handoff package.

## Primary files to use

- `tokens/luxia-design-system.css`
- `components/luxia-component-specs.json`
- `docs/luxia-design-system-handoff.md`

Keep `tokens/luxia-official-foundations.json` as the official raw foundation-token reference.

## Figma remains source of truth for

- exact component dimensions
- exact spacing inside components
- prototype interactions
- hover/click behavior
- overlays
- smart animations
- final visual QA

## Implementation policy

- Apply only Fancy Factory rules already documented in this repository.
- Do not use legacy/archive files as primary implementation sources.
- Use `_archive/` only for historical reference.

## Verification TODO

Some component pages mention `Primary #5E77EB`, while the official Colors foundation defines Primary as `#30214E`.

Do NOT replace `#30214E` with `#5E77EB` unless confirmed by the Figma source or Fancy Factory.

## How to preview locally

`preview/index.html` is a QA board that shows the documented component variants and states.

Option 1:
Open `preview/index.html` directly in Chrome.

Option 2:
In VS Code, install/use Live Server, right-click `preview/index.html`, then choose "Open with Live Server".

This preview is only for checking the created CSS/components visually. It is not a production app, and it is not guaranteed pixel-perfect until Figma Dev Mode values are applied. It does not replace Figma.
