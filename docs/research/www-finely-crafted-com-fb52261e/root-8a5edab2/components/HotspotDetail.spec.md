# HotspotDetail (RecipesCarousel + placeholder) Specification

## Overview
- **Target file:** `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/HotspotDetail.tsx` (may add `RecipesCarousel.tsx` beside it)
- **Screenshot:** `docs/design-references/www-finely-crafted-com-fb52261e/root-8a5edab2/desktop-1440-hotspot-staff-picks.png`
- **Interaction model:** click (open/close), **drag-driven carousel** (mouse + touch, `cursor:grab`, `touch-action:pan-y`) + click on pagination dots / side cards

## Props contract (must match exactly)
```ts
import type { HotspotId } from "../shared/content";
export interface HotspotDetailProps { hotspot: HotspotId | null; onClose: () => void }
export function HotspotDetail(p: HotspotDetailProps): JSX.Element
```
`hotspot === "staff-picks"` → RecipesCarousel. Any other id → Placeholder. `null` → hidden (fade out 500ms, then invisible). Scene dimming is done by the page. Root: `absolute inset-0 z-3`, no background.

## DOM Structure (RecipesCarousel)
```
div.content  abs-fill flex items-center justify-center overflow-hidden
  div.cards-wrapper  font-size max(40px,8.8vmin); width 5.4444444444em; perspective 10em
    ul.cards  relative flex flex-nowrap list-none transform-3d, transform translate3d(-index*cardWidth + dragDx, 0, 0), cursor grab (grabbing while dragging), select-none, touch-action pan-y
      li.card-item ×5  flex 1 0 100%; transform rotateY(calc(var(--velocity)*1deg)); transform-3d
                       (<1024px only: li:not(:first-child) margin-left -1.7777777778em)
        div.recipe-card  bg #e5e3d3; padding .0777777778em; transform-3d; backface-hidden; transform = per-offset (below)
          header.text-center
            h2.title  Knockout uppercase color #000104; font-size .8181818182em; line-height .8333333333em; letter-spacing -.02em; my-[.7222222222em]; relative
              span → title with <br> at "\n"
              small "View Recipe"  absolute top-full left-1/2 -mt-[.5833333333em] whitespace-nowrap Motlow font-size .3333333333em letter-spacing .04em
          picture.image  relative block bg #000104; ::before pt-[90.9090909091%]
            img  absolute top-[4%] left-0 h-[92%] w-full object-contain backface-hidden draggable=false alt=title
  ol.paginator  absolute left-1/2 bottom-[5.5vh] -translate-x-1/2 flex list-none
    li.item ×5 (button)  size 8px mx-[7px] relative; HexagonIcon-shaped FILLED cream hexagon (path fill #eae8db, no stroke)
BackButton shown={hotspot!==null} onClick={onClose}
```

## Computed values @1440×900 (8.8vmin = 79.2px)
- card width 431px, height 595px; wrapper box x=504,y=153. Title 64.8px / lh 54px / ls -1.296px. small 21.6px.
- Track: `translate3d(-862px,0,0)` at index 2 (= -index × 431px on ≥1024).

## Per-offset card transforms (offset = cardIndex − activeIndex)
| offset | recipe-card transform | small |
|---|---|---|
| 0 | `translate(0,0)` | opacity 1, visible, `translate(-50%,0)` |
| −1 | `translate3d(0,.125em,-20px) rotate(-4deg) scale(.85)` | opacity 0, hidden, `translate(-50%,250%)` |
| +1 | `translate3d(0,.125em,-20px) rotate(4deg) scale(.85)` | same as −1 |
| −2 | `translate(20%,0) translate3d(0,.375em,-40px) rotate(-8deg) scale(.7)` | hidden |
| +2 | `translate(-20%,0) translate3d(0,.375em,-40px) rotate(8deg) scale(.7)` | hidden |
| ≥|3| | same as ±2 | hidden |
- Transition between index changes (not measured — source is GSAP): card transform + track translate 700ms `cubic-bezier(.25,.46,.45,.94)`; small opacity/translate 400ms (delay 200ms when appearing).
- Initial index: `RECIPES_INITIAL_INDEX` (2).

## Drag behaviour
- Pointer down on track → track follows `dx` 1:1 (no transition while dragging); `--velocity` = clamp(pointer velocity px/frame × 0.5, −15, 15) set on ul and eased back to 0 (lerp 0.15/frame) → cards tilt rotateY while flung.
- Release: if |dx| > 15% of card width → index ∓ 1 (clamped 0..4); else snap back. Clicking a side card (no drag, |dx|<5) makes it active.
- Keyboard: ArrowLeft/ArrowRight change index when mounted.

## Pagination dots
- Inactive: `opacity:.5; transform:translate(0,0)`. Active: `opacity:1; transform:scale(1.5)`. Transition 300ms ease-out. Click → set index. aria-label `Go to recipe N`.

## Entrance / exit
- Open: cards fade in (opacity 0→1) and rise `translateY(40px)→0`, staggered 60ms by |offset|, 700ms ease-out; dots fade in after 400ms.
- Close: all fade to 0 in 400ms.

## Placeholder (other 7 hotspots)
- Centered `div` with PrimaryButton-like 1px cream border box, padding 2em 3em: title of the hotspot (Jasper Standard uppercase `fc-fluid [--fs-min:48px] [--fs-delta:92]`, ls -.02em, lh .9) and below it its CTA (Motlow uppercase .04em, `fc-fluid [--fs-min:17px] [--fs-delta:7]`, opacity .75). Data from `HOTSPOTS`. No invented copy.

## Assets
- `RECIPES`, `RECIPES_INITIAL_INDEX`, `recipeImage(slug)`, `HOTSPOTS` from `../shared/content`; `BackButton`, `PrimaryButton` from `../shared/*`.

## Text Content (verbatim)
Titles (uppercase via CSS): "Jack Honey / & Ginger", "Tennessee Honey / & Lemonade", "Tennessee Honey / & Ginger Beer", "Jack / & Coke", "Jack Honey / Smash". Each: "View Recipe".

## Responsive Behavior
- Everything scales with `max(40px, 8.8vmin)`. **≥1024:** cards side by side, no overlap. **<1024 (768/390):** each card after the first overlaps previous by `-1.7778em`; track offset = −index × (cardWidth − 1.7778em). 390×844: 8.8vmin = 40px (min) → card 218px wide.
