# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

## StockPulse (classroom app)

`src/App.tsx` renders the StockPulse inventory dashboard. The original single-file
showcase is preserved as a teaching "before" example at
`docs/stockpulse_monolith_reference.tsx`; the working app is split up like this:

- `src/stockpulse/StockPulseApp.tsx` — the container: owns all state and handlers
- `src/stockpulse/types.ts`, `data.ts`, `utils.ts` — models, seed data, pure helpers
- `src/stockpulse/components/` — header, KPI strip, toolbar, grid/table views, card,
  modals, toasts and teaching callouts

Styling is Tailwind CSS v4 (configured in `vite.config.ts` and `src/index.css`).
Dark mode follows the `.dark` class toggled in the header, not the OS setting.

See [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md) for the color/typography/spacing tokens,
component API, state flow and contributor conventions.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
