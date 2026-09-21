# IntroVideoUI + SoundToggle Specification

## Overview
- **Target files:**
  - `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/SoundToggle.tsx`
  - `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/IntroVideoUI.tsx`
- **Screenshot:** `docs/design-references/www-finely-crafted-com-fb52261e/root-8a5edab2/desktop-1440-intro-video.png`
- **Interaction model:** time-driven (video progress) + click (skip, sound)

## Props contracts (must match exactly)
```ts
export interface SoundToggleProps { muted: boolean; onToggle: () => void; className?: string }
export function SoundToggle(p: SoundToggleProps): JSX.Element

export interface IntroVideoUIProps {
  /** Seconds. */
  currentTime: number;
  duration: number;
  visible: boolean;
  onSkip: () => void;
}
export function IntroVideoUI(p: IntroVideoUIProps): JSX.Element
```
The `<video>` element itself is NOT part of this component (the 3D scene owns it as a texture). IntroVideoUI renders only overlay chrome. SoundToggle is rendered separately by the page (it persists into explore mode) — do not render it inside IntroVideoUI.

## DOM Structure
```
SoundToggle:
div.sound  (absolute top-[1.6666666667em] left-[1.6666666667em], z-4; font = label-l fluid 18→24px, used only for positioning em)
  button (size 1em; own font-size fluid 24→30px: fc-fluid [--fs-min:24px] [--fs-delta:6]; aria-label "Mute sound"/"Unmute sound")
    SoundIcon muted={muted} (full size, stroke currentColor)

IntroVideoUI (root: absolute inset-0 z-5 pointer-events-none; children pointer-events-auto):
  span.current-time  label-l, absolute left-[1.6666666667em] bottom-[1.4583333333em]  → "MM:SS"
  button.skip-video  label-l, absolute top-[1.4583333333em] right-[1.6666666667em]   → "Skip Video"
  span.progress  absolute bottom-0 left-0 h-[4px] w-full bg-fc-honey origin-left, scaleX(currentTime/duration)
```

## Computed Styles
- **label-l** (time + skip): Knockout, uppercase, `letter-spacing:-.01em`, `fc-fluid [--fs-min:18px] [--fs-delta:6]` (1440 → 22px, lh 25.3px = 1.15). Color `#eae8db`.
  - @1440: time box at x=37, y=843 (bottom 32px); skip box 64×25 at x=1339,y=32 (right 37px).
- **skip hover/focus-visible:** color → `#ffcb05`, `transition: color .3s linear`.
- **progress:** 4px, `#ffcb05`; update via transform scaleX (no transition, it follows timeupdate; add `transition-transform duration-200 ease-linear` for smoothness).
- **SoundToggle** @1440: button 28×28 at x=37,y=37. SoundIcon path transitions: `all .4s cubic-bezier(.25,.46,.45,.94)` — already implemented in shared `SoundIcon` (volume arc draws on/off; minus line appears when muted).
- Sound hover: none in source beyond cursor pointer.

## States & Behaviors
- **visible:** root `opacity 0→1` 400ms linear when true; `1→0` + pointer-events-none when false.
- **Time format:** `00:23` → zero-padded minutes:seconds of `Math.floor(currentTime)`.
- **Skip click:** calls `onSkip` (page stops video & transitions to explore).

## Assets
- `SoundIcon` from `../shared/icons`.

## Text Content (verbatim)
"Skip Video", time "00:00" format.

## Responsive Behavior
- Same layout at all widths; only fluid font sizes change (18px at ≤480, 22px @1440, 24px ≥1920). Positions are em-based so they scale with font.
