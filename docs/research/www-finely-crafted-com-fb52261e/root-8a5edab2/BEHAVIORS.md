# BEHAVIORS — finely-crafted.com `/`

Captured 2026-09-22 via Chrome DevTools MCP at 1440x900, 768x1024, 390x844.
Source stack: Vue SPA (`router-link-active` classes, CSS-module hashed class names), custom WebGL (1 `<canvas>`), GSAP-style JS tweens (inline transforms), OneTrust cookie banner, no smooth-scroll library (no Lenis/Locomotive). Page is a single fixed 100vw x 100vh app — **document never scrolls** (`scrollHeight == innerHeight`).

## Global
- `html { font-size: 10px }`. Body bg `rgb(0,1,4)`, text `rgb(234,232,219)`.
- Every overlay layer is `position:absolute; inset:0` (`.abs-fill`).
- Font sizes are viewport-fluid (see Responsive).
- Audio: background music loop + per-area ambience + UI hover/click SFX (`/static/audio/*.ogg`). Sound toggle top-left.

## 1. Preloader / Landing (route `/`) — TIME-DRIVEN, then CLICK
Timeline measured from navigation start (150ms sampling):

| t (ms) | Event |
|---|---|
| 0–370 | `.direct-preloader` (small JD "COMPLEX" square logo, 55px) visible, then opacity→0 |
| ~370 | Collab logos row (JD complex square ×, JD script logo ×, Shoe Surgeon skull) at opacity 1 (instant) |
| 700–1060 | "Presents" (Knockout, uppercase) fades 0→1 (~350ms) |
| 370–9400 | Bottom progress bar (4px, `#FFCB05`, full width, `transform: scaleX(0→1)` origin left) tracks asset loading |
| 4900–5560 | Logos + "Presents" fade 1→0 together (~650ms) |
| 5500–6400 | Title "FINELY / CRAFTED": each letter flips in — `rotateX(-90deg)→0` + opacity 0→1, per-letter stagger ≈40ms, per-letter duration ≈600ms, ease-out. Letter `transform-origin: 50% 50%` (e.g. `25.15px 60px`), parent line `perspective: 1371px` (≈10×font-size), `transform-style: preserve-3d` |
| 5700–6450 | Shoe line-art image fades 0→1 (~750ms) |
| 6150–6950 | Names aside ("Shoe Surgeon × Jack Daniel's") fades 0→1 (~800ms) |
| 9400–9900 | Progress bar fades 1→0 (~500ms) at 100% |
| 9650–9900 | ENTER button fades 0→1 (~300ms) |

- **ENTER hover:** button `color` + `border-color` `rgb(234,232,219)` → `rgb(255,203,5)`, `transition: color .3s linear` (border uses currentColor). Label has two stacked spans (visible + `aria-hidden` duplicate, opacity 0) — duplicate is unused at rest.
- **ENTER click:** preloader fades out → 3D scene with intro video on projector wall; overlay shows video UI.

## 2. Intro video phase — TIME-DRIVEN
- `intro-large.mp4` (27.6s, unmuted, no loop) plays in an **offscreen `<video>`** (`left:-100vw`) used as a WebGL texture on the lounge projector wall. Camera is fixed looking at the wall.
- Overlay: sound toggle (top-left 37px/37px, 28px icon), `current-time` counter bottom-left (Knockout 22px, "00:23"), progress bar (4px `#FFCB05` bottom, width = currentTime/duration), "SKIP VIDEO" top-right (Knockout 22px uppercase, `transition: color .3s linear`, hover → yellow).
- On end or Skip → router pushes `/area/lounge`, explore mode.

## 3. Explore mode (`/area/:area`) — SCROLL (wheel/drag)-DRIVEN camera
- Wheel (and touch drag) moves the camera along a predefined spline through the studio. **Not native scroll.** 12 × `deltaY:200` wheel ticks dollied the camera from the bar close-up to a wide lounge view (see `desktop-1440-lounge-scrolled.png`).
- "SCROLL TO EXPLORE" hint (Motlow smallcaps, centered) with a 1px dotted vertical line; keyframes `scroll-hint`: `0%,100% translate(0)`, `75%,95% translateY(6.5em)`. Hint fades out on first scroll (opacity 0.288 after first tick, then removed).
- Custom cursor over canvas: hexagon outline (48×48 viewBox, masked) + "move" arrows SVG; starts `scale(0.05) opacity 0`, grows on canvas hover.
- Areas: `/area/lounge` (Jack Honey Bar), `/area/school` (Shoe School), `/area/court` (The Court). Changing area = camera flight + URL change.
- Court shows hint text "COLLECT ALL THE HONEY FOR AN EXCLUSIVE DROP".

## 4. Hotspots — HOVER + CLICK
- Rendered as gold glowing hexagon gems in 3D (sprite `hotspot.webp`, hover `hotspot-hover.webp`), plus accessible DOM buttons "Open to <name>".
- 8 hotspots: Staff Picks (Discover), Sweepstakes (Enter here), 2019-2020 Collab (View Lookbook), Production (Discover), 2021 collection (Lookbook), 2018 Collab (View Lookbook), Design Board (Explore), Materials (Specs.).
- Hover: SFX `hoverGoldDiamond`, label card flips in (uses same letter-flip pattern).
- Click → route `/area/<area>/view/<slug>` (e.g. Staff Picks → `/area/lounge/view/recipes`) → fullscreen detail view (scene darkened) with BACK (top-right, Knockout + hexagon-× icon).
- **Staff Picks detail = drag carousel** (`cursor: grab`, `touch-action: pan-y`) of 5 recipe cards (cream `#EAE8DB` card, black image panel, Knockout title), active card centered & larger, side cards rotated ±~5°; dot pagination bottom center. Cards: Jack Honey & Ginger, Tennessee Honey & Lemonade, Tennessee Honey & Ginger Beer ("VIEW RECIPE"), Jack & Coke, Jack Honey Smash.
- Other 7 detail views: NOT yet extracted (Phase 3 work).

## 5. Honey progress nav (top center) — STATE-DRIVEN
- Bee icon (52×33) at top center (y=46), wings are separate paths (`g.wings > path.wing.left/right`) — likely flap animation on hover (SFX `hoverBee`).
- 8 hexagon outlines (26px) in two honeycomb clusters left/right of bee; each gets `hotspot-single.webp` fill when that hotspot is visited. Keyframe `hexagon-move`: `75%,100% rotate(60deg)`; `index-bounce`: `0,100% scale(1)`, `50% scale(.7)`.
- List fades with `transition: opacity .3s linear, visibility .3s linear` (hidden while menu open).

## 6. MAP menu — CLICK
- Trigger: mini-map button bottom-left (104×40 isometric SVG floorplan, current area highlighted yellow) with "MAP" label (Motlow 17.67px smallcaps) above. Button `transition: opacity .3s linear .45s, visibility .3s linear .45s`.
- Opens fullscreen nav over dimmed scene (background span `rgb(0,1,4)` fades up):
  - 3 staggered links (Jasper Standard 122.67px, lh 110.4px, ls -2.45px, uppercase) indented in a zig-zag: "1 JACK HONEY BAR", "2 SHOE SCHOOL", "3 THE COURT". Index numbers in Motlow 29.33px; active item gets a hexagon outline around its index.
  - Link hover: yellow duplicate letter layer flips in per-letter (`rotateX(-90deg)` → 0, yellow `#FFCB05`) — same stagger pattern as title. `transition: color .4s linear`. Items enter with `translateY(28px)→0` + opacity, label starts rotated `rotate(10deg)`.
  - "SWEEPSTAKES" outlined button (same style as ENTER), "Privacy Policy and Terms" bottom-right (underlined), "BACK ×" top-right.

## Responsive
| Element | 1440×900 | 768×1024 | 390×844 |
|---|---|---|---|
| Preloader padding | 180px 0 144px (=20%/16% of vh) | 96px 0 76.8px | 48.8px 0 39px |
| Title fs / lh / ls | 137.14 / 120 / -2.74 | 80 / 70 / -1.6 | 80 / 70 / -1.6 |
| Shoe img width | 408 | 262 | 200 |
| Names fs / lh / ls | 28.33 / 26.56 / 1.13 | 23.2 / 21.75 / 0.93 | 21 / 19.69 / 0.84 |
| ENTER fs / padding | 21.67 / 7.2 30.7 5.4 | 18.4 / 6.1 26.1 4.6 | 17 / 5.7 24.1 4.25 |
| Collab logos fs (em base) | 61.67 | — | 45 |
| "Presents" fs | 29.33 | — | 24 |
- **≥768 (landscape-ish):** title left of shoe, names right of shoe (overlapping bottom-right of shoe), ENTER bottom center. Title is `translate(-100%, -50%)`-anchored left of center.
- **390 (portrait mobile):** single column — title top, shoe center, names below shoe centered, ENTER bottom. Title stays 80px (min clamp).
- Ratios: title ≈ `max(80px, 9.524vw)`; padding ≈ 20vh / 16vh on desktop.
