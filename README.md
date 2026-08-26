# bijengsi.com

Personal portfolio site for **Deodatus Bijengsi** (Bichesq) — Full Stack Developer & Technical Educator / EdTech Engineer.

The site simulates a desktop operating system: visitors "use" a macOS-style desktop (windows, dock, menu bar, terminal) on larger screens, and an iOS-style home screen (app grid, dock, full-screen apps) on phones.

## Tech stack

- **[Next.js 16](https://nextjs.org/)** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** (scaffolding only — most styling is hand-written in `app/globals.css`)
- **[react-icons](https://react-icons.github.io/react-icons/)** (Lucide set) for all icons
- No backend/database — content is static, sourced from `lib/data.ts`

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Other scripts:

```bash
npm run build   # production build (also type-checks)
npm run start   # serve the production build
npm run lint    # eslint
```

## How it works

There is a single route (`app/page.tsx`). It picks a shell at runtime based on viewport/pointer type via `hooks/useIsMobile.ts`:

- **Desktop** (`components/DesktopShell.tsx`) — a macOS-style desktop: draggable/resizable windows (`components/Window.tsx`), a menu bar (`components/MenuBar.tsx`), a dock (`components/Dock.tsx`), and desktop file icons, orchestrated by `hooks/useWindowManager.ts`.
- **Mobile** (`components/mobile/MobileShell.tsx`) — an iOS-style home screen: a status bar, a profile widget, an app grid + dock (`components/mobile/HomeScreen.tsx`), and full-screen "apps" that zoom open from their icon (`components/mobile/MobileApp.tsx`).

Both shells render the same eight sections ("windows" on desktop, "apps" on mobile) — About, Projects, Skills, Terminal, Contact, CV, Uses, Blog — from shared content components in `components/content/`. Only the surrounding chrome differs between shells.

All personal/content data (bio, projects, skills, experience, education) lives in `lib/data.ts`.

## Project structure

```
app/                    Next.js App Router entry (layout, page, global styles)
components/
  DesktopShell.tsx       macOS desktop shell
  Window.tsx             draggable/resizable window chrome
  MenuBar.tsx, Dock.tsx   macOS chrome
  windows/                per-section desktop window wrappers
  mobile/                 iOS shell (home screen, app container, status bar)
  content/                shared section content (About, Projects, Skills, ...)
hooks/                  useWindowManager, useIsMobile, useClock
lib/data.ts             all portfolio content (personal info, projects, skills, experience)
docs/                   design notes (desktop UX spec, mobile iOS UX options)
public/                 static assets (avatar, CV PDF)
```

## Updating content

Most edits (bio, projects, skills, experience, education) only require changing `lib/data.ts` — both shells pick up the change automatically. Blog posts are defined directly in `components/content/BlogContent.tsx`.

## Design docs

- [`docs/landing-page-ux.md`](./docs/landing-page-ux.md) — desktop macOS UX spec (personas, boot sequence, build order)
- [`docs/mobile-ios-ux.md`](./docs/mobile-ios-ux.md) — mobile iOS UX options and the approach that was implemented
