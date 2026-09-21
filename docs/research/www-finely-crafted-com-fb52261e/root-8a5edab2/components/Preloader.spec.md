# Preloader Specification

## Overview
- **Target file:** `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/Preloader.tsx`
- **Screenshots:** `docs/design-references/www-finely-crafted-com-fb52261e/root-8a5edab2/desktop-1440-intro-logos.png`, `desktop-1440-preloader.png`, `tablet-768-preloader.png`, `mobile-390-preloader.png`
- **Interaction model:** time-driven intro sequence, then click (ENTER)

## Props contract (must match exactly)
```ts
export interface PreloaderProps {
  /** 0..1 asset loading progress; parent drives it. */
  progress: number;
  /** Called when ENTER is clicked. */
  onEnter: () => void;
  /** When false, whole layer fades out (opacity 1→0, 600ms linear) then pointer-events none. */
  visible: boolean;
}
export function Preloader(props: PreloaderProps): JSX.Element
```
Timeline is internal (setTimeout from mount). ENTER must not be clickable before it is shown.

## DOM Structure
```
div.root  (absolute inset-0, flex col, items-center, justify-between (md: justify-center), bg #000104, pt 12.5% pb 10% — % of WIDTH)
  span.progress  (absolute bottom-0 left-0 h-[4px] w-full bg #ffcb05, origin-left, scaleX = progress)
  div.collab-logos  (absolute top-[25%] left-1/2 -translate-1/2, flex items-center justify-center)
    JdComplexLogo  (width .8857em)   | CrossIcon divider 14×14 margin 0 .35em |
    JdScriptLogo   (width 1.8857em)  | CrossIcon divider 14×14 margin 0 .35em |
    ShoeSurgeonLogo(width 1em)
  span.presents "Presents"  (absolute top-1/2 left-1/2 -translate-1/2)
  h2.title  → <FlipText text={"Finely\nCrafted"} />   (z-1)
  img.shoe  src=asset("image/shoe.png") alt="Finely Crafted" (width 1em of its fluid font-size)
  aside.names  ul > li "Shoe Surgeon", li "Jack Daniel's" (second li has × drawn by ::before/::after)
  div.submit > PrimaryButton "Enter"
```

## Computed Styles (from source CSS + getComputedStyle @1440×900)
- **Root text color** `#eae8db`; body font Akzidenz 10px (irrelevant).
- **collab-logos (is-small variant):** `fc-fluid [--fs-min:45px] [--fs-delta:25]` (1440 → 61.67px). Logo widths in em as above; paths use currentColor. Divider: 14px square, `margin: 0 .35em`, stroke currentColor. Measured @1440 row box 347×94 at x=547,y=178.
- **presents:** Knockout, uppercase, `letter-spacing:-.01em`, `fc-fluid [--fs-min:24px] [--fs-delta:8]` (1440 → 29.33px, lh 1.15).
- **title:** Jasper Standard, uppercase, `line-height:.875em`, `letter-spacing:-.02em`, `text-align:center`, `max-width:3em`, z-index 1. Font: 80px below 800px; `calc(80px + 100*(100vw - 800px)/1120)` from 800→1920; 180px ≥1920 → use `fc-fluid [--fs-min:80px] [--fs-delta:100] [--fs-from:800px] [--fs-span:1120]`. @1440 = 137.14px, lh 120px, ls -2.74px. Each line gets `perspective:10em` (FlipText lineClassName).
  - **≥768px:** `position:absolute; top:50%; left:50%; text-align:right; transform:translate(-130%,-70%)`.
- **shoe img:** `width:1em`, `fc-fluid [--fs-min:200px] [--fs-delta:312]` (1440 → 408px wide; 768 → 262px; 390 → 200px). Natural 408×430 aspect.
- **names aside:** class label-xl smallcaps → Motlow, uppercase, `letter-spacing:.04em`, `line-height:.9375em`, `fc-fluid [--fs-min:21px] [--fs-delta:11]` (1440 → 28.33px). `text-align:center`, mobile `margin-bottom:1.875em`.
  - ul: list-none. `li + li { position:relative; margin-top:1.40625em }` and its `::before/::after`: `content:""; position:absolute; height:1px; width:.75em; top:-.734375em; left:50%; margin-left:-.375em; background:currentColor; transform:rotate(-45deg)` (after: `rotate(45deg)`).
  - **≥768px:** `position:absolute; top:55%; left:62%; margin-bottom:0`.
- **submit wrapper:** `min-width:7.0833em` (em of button font), button `width:100%; text-align:center`. **≥768px:** `position:absolute; left:50%; bottom:3.5em; transform:translateX(-50%)`. @1440 button box 153×39 at y=785.
- **PrimaryButton** (shared, already built): Motlow uppercase, 1px border currentColor, padding .333em 1.4167em .25em, fluid 17→24px, hover color `#ffcb05` (`transition: color .3s linear`).

## States & Behaviors — timeline (ms from mount, all opacity tweens)
| t | element | change | duration/ease |
|---|---|---|---|
| 0 | collab-logos | opacity 1 (visible immediately) | — |
| 350 | presents | 0→1 | 350ms linear |
| 4900 | collab-logos + presents | 1→0 | 650ms linear |
| 5500 | title | FlipText `shown=true` (letters rotateX(-90deg)→0 + fade, 40ms stagger, 600ms each, ease-out) | built-in |
| 5700 | shoe img | 0→1 | 750ms ease-out |
| 6150 | names aside | 0→1 | 800ms ease-out |
| when progress reaches 1 AND t ≥ 7000 | progress bar | opacity 1→0 | 500ms linear |
| +250ms after bar fade starts | ENTER wrapper | opacity 0→1, pointer-events on | 300ms linear |
- Before shown, title/shoe/names/button are opacity 0 (layout still occupies space).
- **ENTER hover:** text+border `#eae8db → #ffcb05`, 300ms linear.
- **visible=false:** root opacity → 0 over 600ms, then `pointer-events-none` (keep mounted; parent may unmount later).

## Assets
- `asset("image/shoe.png")` via `import { asset } from "../shared/content"`
- Icons: `JdComplexLogo`, `CrossIcon` from `../shared/icons`; `JdScriptLogo`, `ShoeSurgeonLogo` from `../shared/logos`
- `FlipText` from `../shared/FlipText`; `PrimaryButton` from `../shared/PrimaryButton`

## Text Content (verbatim)
"Presents" · "Finely" / "Crafted" · "Shoe Surgeon" · "Jack Daniel's" · "Enter"

## Responsive Behavior
- **Desktop 1440:** title left of shoe (right-aligned, translate(-130%,-70%)), shoe centered, names at top 55% / left 62% (overlapping shoe's lower right), ENTER bottom-center 3.5em from bottom. Padding 180px 0 144px.
- **Tablet 768:** same layout, title 80px, shoe 262px, names 23.2px, button 18.4px. Padding 96px 0 76.8px.
- **Mobile 390 (<768):** flex column `justify-between`: title top (80px, centered, 2 lines), shoe in middle (200px), names below (21px), ENTER at bottom. Padding 48.8px 0 39px.
