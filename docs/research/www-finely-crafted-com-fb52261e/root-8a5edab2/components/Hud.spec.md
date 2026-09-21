# HUD (HoneyProgressNav, MiniMapButton, ScrollHint, CustomCursor) Specification

## Overview
- **Target files** (dir `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/`): `HoneyProgressNav.tsx`, `MiniMapButton.tsx`, `ScrollHint.tsx`, `CustomCursor.tsx`
- **Screenshots:** `docs/design-references/www-finely-crafted-com-fb52261e/root-8a5edab2/desktop-1440-lounge.png` (all four visible except cursor), `desktop-1440-map-nav.png` (nav list hidden while menu open)
- **Interaction model:** state-driven (visited hotspots, active area), click (mini-map), pointer-follow (cursor), time loop (scroll hint)

## Props contracts (must match exactly)
```ts
import type { AreaId } from "../shared/icons";
import type { HotspotId } from "../shared/content";
export function HoneyProgressNav(p: { visited: HotspotId[]; listHidden: boolean; visible: boolean }): JSX.Element
export function MiniMapButton(p: { active: AreaId; hidden: boolean; onClick: () => void }): JSX.Element
export function ScrollHint(p: { visible: boolean }): JSX.Element
export function CustomCursor(p: { enabled: boolean }): JSX.Element  // enabled while pointer is over the canvas in explore mode
```
Use `HOTSPOTS` (order!) and `asset()` from `../shared/content`.

## 1. HoneyProgressNav
DOM: `nav` (absolute, `top:min(6vh,1.7692307692em)`, `left:50%`, `-translate-x-1/2`, z-4, select-none, **font-size 26px fixed** below 1920px) → `BeeIcon` (block, width 2em = 52px, overflow visible) + `ul` (list-none; `transition: opacity .3s linear, visibility .3s linear`; when `listHidden`: opacity 0 invisible) → 8 `li`.
- Each li: `size-[1em] absolute top-1/2 left-1/2 cursor-pointer` + transform per index (em):
  1 `translate(-2.6923em,-.8846em)` · 2 `(-3.1923em,-.0385em)` · 3 `(-3.6923em,-.8846em)` · 4 `(-4.6154em,-.2308em)` · 5 `(1.7692em,.0385em)` · 6 `(2.2692em,-.8077em)` · 7 `(2.7308em,.0385em)` · 8 `(3.6923em,-.5769em)`
  - Positions are relative to the ul, which sits right under the bee (ul box starts at bee bottom-left, width 52px, height 0). @1440 first hex at x=650,y=40 (bee at x=694,y=46).
- li content: `HexagonIcon` (block size-full, stroke-width 2, currentColor `#eae8db`) + `img src=asset("image/hotspot-single.webp") alt={title}` at `absolute top-[.1538em] left-[.1923em] w-[.6154em] h-auto`, **visible only if visited** (`invisible` otherwise). When it becomes visible: scale 0→1 + opacity, 400ms `cubic-bezier(.25,.46,.45,.94)`.
- Bee hover: wings flap — `.wing.left` rotate(-12deg) about its right edge, `.wing.right` rotate(12deg) about left edge, 150ms alternate ×2 (approximation; source uses GSAP). Target via `[&_.wing.left]:` arbitrary variants on the BeeIcon wrapper with `group-hover`.
- `visible` false → whole nav opacity 0 (300ms linear), pointer-events none.

## 2. MiniMapButton
DOM: `button` (absolute, `w-[104px]`, `left:.7692em; bottom:.7692em` (≥1024px: `left:1em; bottom:.95em`), z-4, font `fc-fluid [--fs-min:26px] [--fs-delta:14]`, `transition: opacity .3s linear .45s, visibility .3s linear .45s`; `hidden` → opacity 0 invisible with `delay-0`), aria-label "Open map".
- Children: `span.instruction` "Map" — label-m smallcaps: Motlow, uppercase, `letter-spacing:.04em`, `fc-fluid [--fs-min:13px] [--fs-delta:7]` (1440 → 17.67px); `absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[175%] whitespace-nowrap text-fc-cream`.
- `MiniMapIcon active={active}` block w-full (already handles room highlight). Hover/focus-visible: the outline path (`opacity .3`) → 1 — add `[&_path[stroke-width='1.3']]:group-hover:opacity-100` style or wrap; transition opacity .3s linear.
- @1440: svg box 104×40 at x=35,y=826; label at y=791.

## 3. ScrollHint
DOM: `div` (absolute top-1/2 left-1/2 -translate-1/2 pointer-events-none, font `fc-fluid [--fs-min:11px] [--fs-delta:5]`, flex col items-center) →
- `span.visual` (is-reversed → `-scale-y-100`): `h-[10em] w-px relative block mx-auto` (10em of the hint's own fluid size → 143px @1440), background = dotted line: `linear-gradient(0deg,#fff,#fff 20%,transparent 0,transparent)` with `background-size:100% 5px`. `::after`: `content:""; absolute top-0 left-[-10%] w-[120%] h-[3.5em] bg-fc-honey; animation: fc-scroll-hint` (use `after:animate-fc-scroll-hint`, keyframes already in globals: 0/100% translate(0), 75–95% translateY(6.5em), 2s cubic-bezier(.785,.135,.15,.86) infinite).
- `p.label` "Scroll to explore" (source class `label-m smallcaps`): Motlow, uppercase, `letter-spacing:.04em`, own font `fc-fluid [--fs-min:13px] [--fs-delta:7]` (1440 → 17.67px, lh 1.15), `mt-[1.2em] w-[6em] text-center` → wraps to "SCROLL TO / EXPLORE".
- visible → opacity 1; hidden → opacity 0, 600ms linear.

## 4. CustomCursor
- `div` fixed top-0 left-0 size-0 z-8 pointer-events-none; translate follows pointer with lerp (0.2 per frame, requestAnimationFrame).
- Children (source CSS verbatim): hexagon 106×106 `absolute top-0 left-0 -translate-1/2`, figure `stroke:#000104; stroke-width:4px; fill:none` (masked) → `HexagonIcon strokeWidth={4} className="text-fc-ink size-full"`. Plus `MoveArrowsIcon` 70×20 `absolute top-0 left-0 -translate-1/2 text-fc-ink`.
- enabled=false → `opacity:0; visibility:hidden; scale(.05)`; enabled=true → `opacity:1; scale(1)`, 350ms `cubic-bezier(.25,.46,.45,.94)`. Hide native cursor is the page's job (not here).

## Responsive
- Nav: fixed 26px scale <1920. Mini-map: position switch at 1024px. All else fluid via fc-fluid.
- Mobile 390: same components; cursor disabled on touch (`(hover:hover)` media — render nothing when `matchMedia('(hover: hover)')` is false).
