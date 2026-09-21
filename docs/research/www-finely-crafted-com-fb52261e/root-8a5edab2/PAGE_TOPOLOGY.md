# PAGE TOPOLOGY — finely-crafted.com `/`

Single fullscreen app (100vw×100vh, no document scroll). All layers `position:absolute; inset:0`, stacked in DOM order inside `<main>`:

| z-order (bottom→top) | Layer | Class (source) | Interaction model |
|---|---|---|---|
| 1 | WebGL canvas + dim background span | `.canvas-container` | scroll(wheel/drag)-driven camera, hover/click hotspots |
| 2 | Preloader / landing | `.site-preloader` | time-driven intro → click ENTER |
| 3 | Header: honey progress nav (bee + 8 hexagons), sound toggle, mini-map button, scroll hint | `header`, `nav.progress`, `.sound-button`, `.mini-map` | state-driven / click |
| 4 | MAP menu (fullscreen nav) | `nav.main-navigation` | click-driven |
| 5 | Hotspot overview / detail views | `.hotspot-overview` | click (open) + drag carousel |
| 6 | Intro video UI (time, progress, skip, sound) | `.area-video-player` | time-driven + click skip |
| 7 | Global loading bar (4px) | `.generic-loader` | time-driven |
| 8 | Custom cursor | `.custom-cursor` | pointer-follow |
| 9 | Cookie banner (OneTrust) | `#onetrust-consent-sdk` | out of scope (3rd-party) |

## App states (in order)
1. **Preloader** (`/`) — logos → "Presents" → title flip-in + shoe + names → ENTER.
2. **Intro video** (`/`) — projector wall plays `intro-large.mp4`; skip/end →
3. **Explore** (`/area/lounge` | `/area/school` | `/area/court`) — camera rail, hotspots, honey nav, mini-map.
4. **MAP menu** (overlay on 3) — area links, Sweepstakes, Privacy, Back.
5. **Hotspot detail** (`/area/<area>/view/<slug>`) — e.g. recipes carousel; Back → 3.

## Proposed clone component breakdown
Namespace `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/` (shared icons in `…/shared/icons.tsx`):

| Component | Complexity | Notes |
|---|---|---|
| `Preloader` (+ `FlipText`, `CollabLogos`) | medium | exact timeline in BEHAVIORS §1 |
| `PrimaryButton` | low | ENTER / SWEEPSTAKES outlined button |
| `IntroVideoUI` | low | time, progress, skip, sound |
| `HoneyProgressNav` | medium | bee + 8 hexagons, fill state |
| `SoundToggle`, `MiniMapButton`, `ScrollHint` | low each | |
| `MapMenu` | medium | 3 flip-text links, stagger |
| `CustomCursor` | low | |
| `StudioScene` (R3F) | high — approximation | textured primitives + video wall + hotspot sprites + camera spline; geometry not downloadable (embedded in JS bundle) |
| `HotspotDetail` / `RecipesCarousel` | medium | 1 of 8 detail views extracted so far |

## Routing decision for clone
Original uses client-side routes `/area/*`. Clone keeps everything on `/` (approved output plan) with in-app state; optionally mirror `/area/[area]` later — needs user approval (new routes).

## Screenshots (docs/design-references/www-finely-crafted-com-fb52261e/root-8a5edab2/)
desktop-1440-intro-logos, desktop-1440-preloader, desktop-1440-intro-video, desktop-1440-lounge, desktop-1440-lounge-scrolled, desktop-1440-map-nav, desktop-1440-school, desktop-1440-court, desktop-1440-hotspot-staff-picks, tablet-768-preloader, mobile-390-preloader.

## Raw extraction artifacts (this folder)
preloader-svgs.json, overlay-svgs.json, lounge-overlay.json, map-nav.json, hotspots-content.json, hotspot-detail-staff-picks.json.
