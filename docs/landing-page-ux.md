# Landing Page UX Guide
**bijengsi.com — macOS Portfolio**

---

## The Core Problem

A traditional portfolio has an implicit contract with the visitor: there's a hero, you scroll, content appears. The interaction model is invisible because everyone already knows it.

This site breaks that contract intentionally — that's the point, and it's the "wow." But that also means the visitor lands on what looks like a desktop with a wallpaper and a dock, and their first thought is: *"what am I supposed to do here?"* If they don't figure it out in 3–5 seconds, they leave. The wow becomes a blocker.

---

## Visitor Types

Three distinct audiences land on this site, each with a different mental model:

**Recruiters** are often non-technical and used to scrolling through a PDF-like portfolio. The macOS metaphor may genuinely confuse them. They need the most hand-holding and respond well to familiar affordances like a CV file icon.

**Fellow developers** will immediately get it, feel delighted, and explore everything on their own. They don't need guidance — but they should be rewarded for their curiosity (easter eggs, terminal commands, etc.).

**Potential clients** sit somewhere in between. They know what a Mac looks like but may not instinctively click the dock. A brief visual cue is enough to orient them.

---

## What the First 5 Seconds Must Answer

Before a user touches the dock, the page must answer three questions without them having to ask:

| Question | Answer mechanism |
|---|---|
| *Who is this?* | Name and role visible in menu bar + auto-opened About window |
| *How do I explore this?* | Boot animation primes the OS mental model; dock hint confirms it |
| *Why should I keep going?* | The design quality itself signals competence; dock icons signal depth |

A blank desktop with a dock answers none of these passively.

---

## UX Expectations

### Expectation 1 — About window opens automatically on load

Not because the user clicked — because the site decided to introduce you. This is the functional equivalent of a hero section. It doesn't need to be full-screen; it opens in a natural position, like someone has already started their day and left a window open. The visitor immediately sees your name, face, and title without doing anything.

**Implementation:** Delay `openWindow('about')` by ~700ms so the dock and menu bar animate in first, then the window appears.

---

### Expectation 2 — Boot / fade-in sequence

The desktop shouldn't just appear. A staged entrance makes the page feel like it's booting and primes the visitor's mental model: *"this is an OS."*

**Sequence and timing:**

| Element | Animation | Delay |
|---|---|---|
| Wallpaper + orbs | Already visible (no animation needed) | — |
| Menu bar | Slides down from top | 0ms |
| Dock | Slides up from bottom | ~320ms |
| About window | Fades + scales in | ~700ms |
| Dock hint | Fades in | ~1300ms |

---

### Expectation 3 — First-visit dock hint

A small, dismissible label above the dock on the very first visit — *"Click an icon to explore ↓"* — that disappears after ~4 seconds or on the first dock click. Stored in `localStorage` so it never appears again after the first interaction.

This is the only affordance needed. It answers *"how do I navigate?"* without being patronising.

**Key rules:**
- Show only once, ever (`localStorage.setItem('dock-hint-seen', '1')`)
- Auto-dismiss after 4 seconds even if the user does nothing
- Dismiss immediately on any dock click
- No close button needed — it's not intrusive enough to require one

---

### Expectation 4 — Desktop file icons

One or two icons sitting on the desktop wallpaper itself, like actual macOS desktop files. These are immediately familiar to every visitor regardless of technical background, provide additional navigation affordance, and double as quick links.

**Recommended icons:**

| Icon | Links to | Why |
|---|---|---|
| `resume.pdf` | CV window | Recruiters recognise this pattern instinctively |
| `README.md` | About window | Signals developer fluency to technical visitors |

Position: bottom-right, above the dock. Use a frosted glass card style consistent with the rest of the UI.

---

### Expectation 5 — Menu bar carries your name

The top-left of the menu bar is where macOS puts the app name. It should read **Deodatus Bijengsi** — so even before the About window opens, a visitor scanning the screen sees your name in the most persistent element on the page.

---

## The Ideal Happy Path

```
Page loads
  → Wallpaper visible immediately
  → Menu bar slides down (t=0ms)
  → Dock rises up (t=320ms)
  → About window opens (t=700ms)
     → Visitor sees: name, face, title, bio
     → They click Experience or Education in the sidebar
  → Dock hint appears (t=1300ms), dismissed on first click
  → Visitor closes About, clicks Projects in dock
  → Visitor clicks CV in dock or desktop icon
  → Visitor opens Contact, composes a message, sends
```

That is a complete recruiter journey — no scrolling, no confusion, no instruction manual.

---

## Build Order

Implement in this sequence to keep the experience coherent at each step:

1. **Boot animation** — menu bar slide-down, dock slide-up (CSS keyframes, applied via a `desktop-boot` class removed after animations complete)
2. **Auto-open About** — delay `openWindow('about')` by 700ms inside a `useEffect` on the page root
3. **Dock hint** — `localStorage`-gated tooltip component, auto-dismisses at 4s or on dock click
4. **Desktop file icons** — two positioned `dsk-file` elements bottom-right; clicking opens the corresponding window

---

## Implementation Notes

- The `desktop-boot` CSS class should be removed from the desktop `div` after ~1600ms (once all animations have finished), so subsequent interactions are never affected by boot styles.
- The dock hint uses `position: fixed` and `z-index: 10000` so it sits above all windows.
- Desktop icons use `position: fixed` so they stay anchored when windows are dragged.
- All timing values are approximate — adjust to feel right on your hardware.
