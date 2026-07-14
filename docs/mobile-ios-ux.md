# Mobile UX: iOS Home Screen — Options for Review

> Companion to [`landing-page-ux.md`](./landing-page-ux.md), the desktop (macOS) design source of truth.
> Status: **implemented (July 2026)** — the recommended options in §6 were approved and built: mobile shell in `components/mobile/`, shared content in `components/content/`, shell switch via `hooks/useIsMobile.ts`.

The desktop site is a macOS simulation. On phones it is currently broken: no `@media` queries, fixed-pixel windows, mouse-only drag/resize. The agreed direction for mobile is an **iOS home-screen metaphor** — a springboard grid of app icons plus a dock, where tapping an icon opens that section full-screen like an app. macOS on desktop → iOS on phone: same "Apple OS family" conceit, right form factor for each screen. This document lays out the options, user-experience first, then implementation.

## 1. Who arrives on mobile, and what they expect

The visitor personas (per `landing-page-ux.md`) skew toward **recruiters and collaborators arriving from LinkedIn/WhatsApp links on their phones** — arguably the majority of first impressions. Their expectations, in priority order:

1. **It must work instantly.** No horizontal scroll, no tiny desktop windows to pinch-zoom. Load-to-content in under ~2s on a mid-range Android on 3G/4G (relevant for the Cameroon/Africa audience).
2. **The delight must not cost usability.** The iOS metaphor should make navigation *more* obvious (everyone knows how a phone home screen works), not be a puzzle.
3. **Fast path to the money actions**: view CV, see projects, contact. A recruiter should reach the CV in ≤2 taps.
4. **Thumb ergonomics**: primary targets in the bottom half of the screen (the dock is perfect for this), tap targets ≥ 44×44px, no hover-dependent UI.
5. **Familiar gestures, no gesture conflicts**: swipe-up-to-go-home collides with browser chrome and pull-to-refresh — a visible control is safer than a gesture (see §4).
6. **Shorter patience for theatre**: the desktop 1.6s boot sequence should be trimmed or repurposed on mobile (see §3, Fidelity).

Why the iOS metaphor serves these expectations rather than fighting them: an icon grid **is** a navigation menu — it's the one UI pattern every phone user already knows. The risk is over-faithfulness (gesture navigation, fake status bars covering real ones); the options below are ranked partly by how well they avoid that trap.

## 2. The home screen: which views become apps, and what goes in the dock

All 8 existing windows map naturally to apps: **About, Projects, Skills, Terminal, Contact, CV, Uses, Blog.** The two desktop file icons (`resume.pdf`, `README.md`) are redundant with CV/About and should not appear on mobile.

### Option 2A — All apps on the grid, "money actions" in the dock *(recommended)*
- Springboard grid (4 columns): About, Skills, Terminal, Uses, Blog + room to grow.
- Dock (max 4, like a real iPhone): **Projects, CV, Contact, About** — the recruiter's happy path lives under the thumb.
- Pros: matches real iOS convention (dock = most-used apps), best ergonomics for the primary persona.
- Cons: some duplication if About is both dock and grid (real iOS doesn't duplicate — dock apps are removed from the grid).

### Option 2B — Dock as "actions", grid as "content"
- Dock holds *verbs*: Contact (mail), CV (direct PDF download), Terminal.
- Grid holds *content*: About, Projects, Skills, Uses, Blog.
- Pros: clean mental model; CV-in-dock as a direct download is the fastest possible recruiter path.
- Cons: direct-download from a dock tap may surprise users who expected a preview; less iOS-authentic.

### Option 2C — Grid + a widget
- Like 2A, but the top of the home screen carries an iOS-style **widget**: avatar, name, "Available for work" status dot (already in `MenuBar.tsx`), and a one-line tagline from `PERSONAL` in `lib/data.ts`.
- Pros: solves the "who is this person?" question without opening any app — important because on desktop the About window auto-opens, but auto-opening an app on mobile would feel like a popup.
- Cons: slightly more build effort; widget content must stay short.

**Recommendation: 2A + the widget from 2C.** The widget replaces the desktop's auto-open About behaviour in a mobile-native way.

### App icons
There are no icon image assets — desktop icons are Lucide glyphs from `react-icons`. Options:
- **(i) CSS squircles wrapping the existing Lucide glyphs** — rounded-square tiles with per-app gradient backgrounds (Projects = blue folder, Terminal = black, Contact = green mail, mirroring real iOS app colours). Zero new assets, consistent with the dock today. *(recommended)*
- (ii) Commission/generate real icon artwork (PNG/SVG) — prettier, but an asset-production project of its own; can be a later upgrade.

## 3. Fidelity levels (decide one)

### Level 1 — "Inspired": icon grid + dock, simple transitions
- Wallpaper reuses the existing radial-gradient + orbs from `globals.css`.
- Tap icon → app fades/slides in full-screen. A top app-bar with title and a close/back control.
- No status bar, no lock screen, no gestures.
- **Effort: smallest. Risk: lowest.** Reads as "themed menu" rather than "an iPhone".

### Level 2 — "Faithful": the convincing simulation *(recommended)*
Everything in Level 1, plus:
- **Status bar** at the top: live clock (reuse `hooks/useClock.ts`), signal/wifi/battery glyphs. Purely decorative; sits below the real browser chrome, so no conflict.
- **App-open zoom animation**: the app scales up *from its icon's position* (CSS transform-origin trick), exactly like iOS. This is the single highest-delight-per-effort feature.
- **Home indicator bar** at the bottom of an open app — but as a **tappable control** (tap to go home), not a swipe gesture (see §4).
- Icon labels under each icon; press feedback (scale-down on `:active`).
- Shortened boot: the desktop's 1.6s boot becomes a ~0.8s "wake" — wallpaper fades in, icons pop in with a slight stagger.

### Level 3 — "Deluxe": lock screen, app switcher, folders
Everything in Level 2, plus:
- **Lock screen** on first visit: wallpaper, big clock, "swipe up / tap to unlock" — replaces the boot sequence as the theatrical moment; gated by `localStorage` like the existing dock hint.
- **App switcher**: long-press or a switcher button shows open apps as cards (would reuse a mobile analogue of `useWindowManager`'s open-state).
- Multiple home-screen **pages** with swipe + page dots, notification **badges** (e.g. a badge on Blog for new posts).
- **Effort: largest.** Real wow-factor, but each extra system is more surface area to get subtly wrong, and lock screens actively delay recruiters from content. Better as a later iteration.

**Recommendation: Level 2 now, cherry-pick Level 3 items later** (lock screen is the most tempting but conflicts with expectation #1 — speed to content).

## 4. How an "app" opens — presentation options

- **(a) Full-screen takeover** *(recommended)*: a `MobileApp` shell renders the **existing window content components unchanged** (`AboutWindow`, `ProjectsWindow`, etc. — their content, minus the `Window.tsx` chrome) full-screen with: status bar (kept), app title bar, scrollable body, tappable home indicator. One app open at a time — simple state, no z-index management needed.
- (b) Bottom sheets (app slides up ~92% of screen, drag down to dismiss): modern-app feel, but breaks the iOS-home-screen fiction (apps aren't sheets) and drag-to-dismiss fights browser pull-to-refresh.
- (c) Keep the macOS `Window.tsx` but force-maximized on mobile: least new code, but ships desktop chrome (traffic lights, resize handles) to touch users where it's dead weight.

**Gesture policy (applies to all):** no swipe-up-home, no edge-swipe-back — both collide with real browser/OS gestures. Navigation = tap home indicator, or tap a back/close control in the app bar. Everything reachable by tap.

## 5. Architecture: how the two shells coexist

- **(1) Two shells, shared content** *(recommended)*: `app/page.tsx` renders `<DesktopShell/>` or `<MobileShell/>` based on a `useIsMobile()` hook (`matchMedia('(max-width: 767px) , (pointer: coarse)')`-style check, re-evaluated on resize/rotation). Content components and `lib/data.ts` are shared; only the OS chrome differs. Requires extracting window *content* from window *chrome* where they're currently coupled, and adding the missing `viewport` export in `app/layout.tsx`.
  - SSR note: the first server render doesn't know the viewport → render nothing shell-specific until mounted (the site already has a boot delay that masks this) or default-to-mobile-CSS with a desktop upgrade.
- (2) Pure CSS responsive (media-query the desktop into shape): rejected — draggable/resizable mouse-driven windows can't be media-queried into a good touch UI.
- (3) Separate `/m` route: rejected — split URLs hurt link-sharing (the recruiter-on-phone shares the link to a colleague on desktop) and add routing the SPA doesn't have.
- (4) Server-side user-agent sniffing: rejected — brittle, breaks on tablets/foldables, complicates caching.

Tablet cut-off: treat ≥768px-with-fine-pointer as desktop (iPads with trackpads get macOS — which is exactly what real iPads aspire to).

## 6. Summary of recommendations

| Decision | Recommended option |
|---|---|
| Home screen layout | 2A grid/dock split + 2C profile widget |
| App icons | CSS squircles over existing Lucide glyphs |
| Fidelity | Level 2 (status bar, zoom-from-icon animation, tappable home indicator, short wake) |
| App presentation | Full-screen takeover reusing existing window content |
| Architecture | Two shells sharing content components, `useIsMobile()` switch |
| Gestures | None — tap-only navigation |
