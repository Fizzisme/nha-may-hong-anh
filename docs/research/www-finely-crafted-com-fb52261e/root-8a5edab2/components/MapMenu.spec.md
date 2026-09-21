# MapMenu Specification

## Overview
- **Target file:** `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/MapMenu.tsx`
- **Screenshot:** `docs/design-references/www-finely-crafted-com-fb52261e/root-8a5edab2/desktop-1440-map-nav.png`
- **Interaction model:** click-driven (open via mini-map, close via BACK or choosing an area); hover roll on links

## Props contract (must match exactly)
```ts
import type { AreaId } from "../shared/icons";
export interface MapMenuProps {
  open: boolean;
  active: AreaId;
  onSelect: (area: AreaId) => void;   // page closes menu + flies camera
  onClose: () => void;
  onSweepstakes: () => void;          // page opens sweepstakes placeholder
}
export function MapMenu(p: MapMenuProps): JSX.Element
```
Scene dimming is NOT done here (WebGL shader in source; page passes `dimmed` to the scene). Root has no background.

## DOM Structure
```
nav.root  absolute inset-0 z-2 flex flex-col items-center justify-center text-center; closed → invisible pointer-events-none (after exit anim)
  BackButton (shared) shown={open} onClick={onClose}           — top/right 1.6667em
  ul.sections  list-none, line-height .9, letter-spacing -.02em
    li.item ×3 (AREAS order)  margin-left: 1.125em | -1.75em | 1.625em  (nth 1,2,3)
      button.link (relative inline-flex, select-none, transition color .4s linear, group)
        span.index-wrapper  absolute top-0 right-full w-[.1em] leading-0 text-center, margin .16em .3em 0 0 (≥768: .125em .1em 0 0)
          span.active-outline  HexagonIcon (stroke 2), size 1.25em, absolute top-1/2 left-1/2 -mt-[.625em] -ml-[.59375em], opacity 1 only when area===active, transition color .4s linear; font-size = index font
          small.index  "1"/"2"/"3" Motlow weight 500, transition color .4s linear
        span.label  Jasper Standard uppercase, relative inline-block, origin-bottom-left, → <RollText text={label.toUpperCase()} active={hovered} />
  div.sweep   PrimaryButton "Sweepstakes" onClick={onSweepstakes}
  p.out-links  "Privacy Policy" and "Terms" (two <a> with underline, target _blank)
```

## Computed Styles
- **ul.sections:** `fc-fluid [--fs-min:48px] [--fs-delta:112]` (1440 → 122.67px), `padding: .75em 0` (≥768: `8vh 0`). @1440 ul box 824×480 at x=308,y=190.
- Label text: 122.67px, lh 110.4px, ls -2.45px, color `#eae8db`. Items @1440: "JACK HONEY BAR" x=446..1132 y=292; "SHOE SCHOOL" x=340..886 y=404; "THE COURT" x=590..1050 y=516.
- **index / outline font:** `fc-fluid [--fs-min:24px] [--fs-delta:8]` (1440 → 29.33px). Outline hex 37×37.
- **Link hover (hover:hover only):** index color → `#ffcb05` + `animate-fc-index-bounce` (scale 1→.7→1, .4s); outline color → honey; label rolls to honey copy (RollText, already built).
- **Sweepstakes:** PrimaryButton default. @1440 at x=624..816, y=670..709 (≈ 1 line gap below ul).
- **out-links:** `absolute bottom-[30px] left-[40px] right-[40px] text-[14px] text-center` (≥768: `text-right left-auto`), color `rgba(234,232,219,.75)`, links `color:inherit; underline`, hover → `#eae8db` (`transition: color .2s linear`). Text: `<a>Privacy Policy</a> and <a>Terms</a>`. Hrefs (verbatim from source DOM): `https://www.complexnetworks.com/privacy-policy/`, `https://www.complex.com/terms` — `target="_blank" rel="noopener noreferrer"`.

## States & Behaviors
### Open (open false→true), t from toggle
- li i (0,1,2): opacity 0→1 and `translateY(28px)→0`; label `rotate(10deg)→0`. Start `50 + i*190ms`, duration 500ms, ease `cubic-bezier(.25,.46,.45,.94)` (ease-out-quad).
- Sweepstakes: opacity 0→1, start 640ms, 230ms linear.
- out-links: opacity 0→1, start 640ms, 520ms linear.
- BackButton: shown=true (its own anim).
### Close (true→false)
- li i: opacity 1→0 and `translateY(0)→-28px`; label `rotate(0)→-10deg`. Start `50 + i*100ms`, duration 650ms, ease-in-out.
- Sweepstakes + out-links: opacity →0, 200ms linear immediately.
- After 1000ms: root `invisible pointer-events-none`; then reset transforms to the "before open" state (translateY 28px, rotate 10deg) so the next open replays.
- Implementation: CSS transitions with per-item `[transition-delay]` via `--i` CSS var + a `phase` state ("closed" | "open" | "closing").

## Assets
- `BackButton`, `PrimaryButton`, `RollText` from `../shared/*`; `HexagonIcon` from `../shared/icons`; `AREAS` from `../shared/content`.

## Text Content (verbatim)
"1" "Jack Honey Bar" · "2" "Shoe School" · "3" "The Court" · "Sweepstakes" · "Privacy Policy" "and" "Terms" · "Back"

## Responsive Behavior
- **1440:** as measured. **768:** labels 71.5px (fluid), padding 8vh. **390 (<768):** labels 48px, padding .75em 0, out-links centered at bottom, index margin .16em .3em 0 0. Zig-zag margins stay (em-based).
