# Copilot instructions for Sakai-ng

Short, action-oriented guidance to help AI coding agents make safe, high-value changes in this repository.

Quick start (what to run)
- Install deps: `npm install` (uses repo `package.json`).
- Dev server: `npm start` (runs `ng serve`, default host http://localhost:4200).
- Build: `npm run build` (invokes `ng build`, output to `dist/sakai-ng`).
- Watch: `npm run watch` (incremental `ng build --watch --configuration development`).
- Tests: `npm test` (Karma + Jasmine).

Big-picture architecture (what to read first)
- Entry: `src/main.ts` — bootstraps with `bootstrapApplication(AppComponent, appConfig)`.
- Application config: `src/app.config.ts` — sets up router providers, HTTP client, PrimeNG theme, animations.
- Routes: `src/app.routes.ts` — top-level routing; many feature routes are lazy-loaded (see `/app/pages/*` files such as `src/app/pages/uikit/uikit.routes.ts`).
- Layout: `src/app/layout/component/*` and `src/app/layout/service/layout.service.ts` — controls the layout, menu, dark-mode and menu behavior. Key files: `app.layout.ts`, `app.menu.ts`, `app.menuitem.ts`, `app.topbar.ts`, `app.sidebar.ts`.
- Pages: `src/app/pages/*` — features, examples and lazy-load route modules.

Project-specific conventions and patterns
- Standalone components: most components use `standalone: true` (no NgModule). Prefer this pattern for new components.
- Angular signals: layout state uses `signal`, `computed`, and `effect` (see `layout.service.ts`). Follow the same reactive primitives where appropriate.
- Lazy-loading routes: use arrow-function `loadChildren: () => import('./path/to/routes')` returning route files (see `src/app.routes.ts` and `src/app/pages/*`). When adding a feature, follow this same pattern.
- Theme & styles: Tailwind + PrimeUI theme. Primary stylesheet: `src/assets/styles.scss` and `src/assets/tailwind.css`. The PrimeUI theme is configured in `src/app.config.ts` via `providePrimeNG`.
- Static assets: `angular.json` config lists `public` as the `assets` input (not `src/assets`). Put static copy-only files in the `public/` folder if you want them included as assets.
- Routing scroll behavior: router is provided with in-memory scrolling and blocking initial navigation in `src/app.config.ts` (keep this when updating router providers).

Integration points & external deps to be mindful of
- PrimeNG / PrimeIcons / primeui themes: UI components rely on `primeng`, `primeicons`, and `@primeuix/themes` (Aura theme). Changes to component styling may require updating theme options in `src/app.config.ts`.
- Tailwind / PostCSS: repo includes `tailwindcss` and PostCSS. Keep Tailwind-aware classes in templates and ensure `src/assets/tailwind.css` and `postcss` config remain consistent.
- Browser APIs: layout toggles dark mode via `document.documentElement.classList` and attempts `startViewTransition` when available. Avoid refactors that remove these DOM interactions without testing.

Common, concrete tasks (examples)
- Add a new top-level route: edit `src/app.routes.ts` and add a child route under the `AppLayout` route or create a lazy `pages.routes.ts` under `src/app/pages/` and wire it with `loadChildren`.
- Add a menu item: edit `src/app/layout/component/app.menu.ts` — menu entries are plain `MenuItem[]` objects with `routerLink` or external `url`.
- Change layout behavior: modify `src/app/layout/service/layout.service.ts` (signals, menu state, dark-mode toggling). Tests or manual checks in the browser are recommended.

Safety and scope rules for AI edits
- Small, focused changes only: Prefer edits under `src/` that are limited to a few files. Large refactors must be discussed first.
- Keep CLI scripts intact: Don’t remove or rename `start`, `build`, `test` scripts in `package.json` unless the change is tested locally.
- Preserve appConfig providers: If changing router providers or PrimeNG config, keep equivalent functionality (blocking navigation, scrolling, theme options).

Where to look for more context
- `README.md` at repo root — standard Angular CLI instructions (dev server, tests, builds).
- `angular.json` — verify assets, styles and build configurations (production vs development).
- `src/app/layout` and `src/app/pages` — the main UI/layout and feature areas.

If something is unclear, ask for
- The exact feature goal (UI copy, new route, component behavior), and whether the change should be styled for the Aura theme.
- Whether the change must be backward-compatible with older browsers (affects use of startViewTransition).

End of guidance — request feedback to iterate.
