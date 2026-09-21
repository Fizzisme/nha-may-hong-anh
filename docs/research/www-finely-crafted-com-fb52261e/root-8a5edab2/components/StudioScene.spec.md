# StudioScene (React Three Fiber) Specification

## Overview
- **Target files:** `src/components/sites/www-finely-crafted-com-fb52261e/root-8a5edab2/StudioScene.tsx` (+ optional helpers in `scene/` subfolder of the same dir)
- **Screenshots:** `desktop-1440-intro-video.png` (projector framing), `desktop-1440-lounge.png` (explore start), `desktop-1440-lounge-scrolled.png` (after 12 wheel ticks), `desktop-1440-school.png`, `desktop-1440-court.png`, all in `docs/design-references/www-finely-crafted-com-fb52261e/root-8a5edab2/`
- **Interaction model:** scroll(wheel)/drag-driven camera rail; hover/click hotspots; time-driven video textures
- **FIDELITY NOTE (approved by user):** the original geometry is embedded in a minified JS bundle and cannot be extracted. Build an **approximate** studio from primitives (boxes, planes, cylinders) using the real downloaded textures/videos. Match composition, palette and lighting mood of the screenshots — not the exact meshes.

## Props contract (must match exactly)
```ts
import type { AreaId } from "../shared/icons";
import type { AppPhase, HotspotId } from "../shared/content";
export interface StudioSceneProps {
  phase: AppPhase;                          // "preloader" | "intro" | "explore"
  introVideo: HTMLVideoElement | null;      // page-owned <video>; show as texture on the lounge projector wall
  targetArea: AreaId;                       // when changed by page (menu), camera flies to that area's rail start
  dimmed: boolean;                          // menu/detail open → darken scene to ~35% brightness over 600ms
  visited: HotspotId[];
  onHotspotClick: (id: HotspotId) => void;
  onHotspotHover: (id: HotspotId | null) => void;
  onAreaChange: (area: AreaId) => void;     // fire when rail progress crosses an area boundary
  onFirstScroll: () => void;
  onPointerOverCanvas: (over: boolean) => void;
  onLoadProgress: (p: number) => void;      // 0..1 from drei useProgress
}
export default function StudioScene(p: StudioSceneProps): JSX.Element   // DEFAULT export (page uses next/dynamic ssr:false)
```
Stack: `three`, `@react-three/fiber`, `@react-three/drei` (installed). `"use client"`. Canvas `className="block size-full"`, `dpr={[1, 2]}`, `gl={{ antialias: true }}`, `camera={{ fov: 50, near: 0.1, far: 200 }}`, background `#000104`, ACES tone mapping, sRGB output.

## Assets (all under `asset(...)` from `../shared/content`)
- Floor: `webgl/floor.webp` (repeat 6×6 on the lounge/school floor; polished concrete, roughness .35, slight env reflection).
- Projector wall: `webgl/videowall.webp` as idle poster; `introVideo` as `THREE.VideoTexture` during intro (and keep showing last frame after).
- School wall video: create an internal muted, looping, playsInline `<video src=asset("video/school-large.mp4")>` → VideoTexture on the large left wall panel of the school corridor (see school screenshot: rounded-corner screen with a person, play-hexagon overlay not needed).
- Design board: `webgl/textures/Mat_DesignBoard.webp` (school wall pin-board). Skull sign: `webgl/textures/Mat_ShoeSurgeonSkull.webp`, bee sign: `webgl/textures/Bee.webp` (lounge back-bar, emissive white, alpha).
- JD bottles: cylinder + label `webgl/textures/Mat_JDBottle_Label_AlbedoTransparency.webp` (transparent) on amber glass (`#b8741a`, transmission-ish, opacity .85).
- Sneakers: boxes textured with `webgl/textures/Mat_Shoe_A_Albedo.webp` / `Mat_Shoe_B_Albedo.webp`, and wall-shelf shoes with `Mat_shoeBrown_Albedo.webp`, `Mat_shoesgreen_Albedo.webp`.
- Safe (court): box with `webgl/textures/Mat_JD_Safe_Albedo.webp` + `Mat_JD_Safe_Normal.webp`.
- Hotspots: sprite `image/hotspot.webp` (gold faceted hexagon gem), hover `image/hotspot-hover.webp`.

## Layout (world units ≈ metres; one continuous studio)
- **Lounge / Jack Honey Bar** (z 0 → −14): room 16w × 5h. Walls `#b9b6ae` (reads light grey under warm light), ceiling dark slats `#1c1c1c`. Curved bar counter along the back and right: white top `#e8e6e0` (0.1 thick, 0.7 deep, height 1.1), front `#3b2c1d` dark wood. 8–10 stools (black thin legs, grey seat). Open black shelving on back-left wall with bottles; skull + bee glowing signs centred on shelving. Projector wall = right back wall plane 6×3.4 at height 2.4 (videowall). Oak barrel (cylinder r .45 h .9, `#7a5230` with dark bands) centre-front holding two sneakers + one JD bottle. 5 pendant dome lamps (warm emissive `#ffe2b0`, pointLight intensity ~8, distance 6, decay 2) + a ceiling spot on the barrel.
- **Shoe School** (z −14 → −34): narrow corridor 7w. Left wall: video screen (rounded) + white machine cabinets; right side: black slatted wall with lit sneaker shelves and clothing racks with leather hides (`Mat_Leather_Normal.webp` as normal map, colours tan/cream/orange). Glass doors at the far end. 3 hanging cone lights.
- **The Court** (z −34 → −52): open room with a basketball half-court floor (`#6b4a2f` wood, cream lines), JD safe on a plinth, hoop on the far wall, darker mood (ambient .15).
- Fog `#000104` near 25 far 60 for depth; ambient light .25 warm; one soft hemisphere light.

## Camera rail
- `CatmullRomCurve3` through ~8 points from lounge close-up (start framing = `desktop-1440-lounge.png`: camera 1.6m high, looking at barrel/bar, slight upward pitch showing ceiling lamps) → pulled-back wide lounge (`lounge-scrolled.png`) → through the arched door into the school corridor → court. Separate look-at curve slightly ahead.
- Progress `t ∈ [0,1]`. Wheel: `target += deltaY * 0.00035` (12 ticks of deltaY 200 ≈ lounge wide shot, t≈0.18). Touch/mouse drag vertical also moves target (0.0015 per px). Clamp. Camera `t` lerps to target with factor `1 - exp(-dt*3)`.
- Pointer parallax: ±2.5° yaw / ±1.5° pitch following pointer, damped.
- Area boundaries: lounge `[0, .38)`, school `[.38, .72)`, court `[.72, 1]` → `onAreaChange` on crossing. `targetArea` change → target = area start (0, .38, .72), flight uses the same lerp.
- First non-zero wheel/drag → `onFirstScroll()` once.
- **phase "preloader":** render nothing expensive? No — render scene (so textures load and `onLoadProgress` reports) but camera parked.
- **phase "intro":** camera fixed facing the projector wall (framing = `desktop-1440-intro-video.png`: wall fills ~60% width centred, bar counter in lower third), rail input ignored.
- **phase "explore":** camera eases (1.5s) from intro framing to rail t=0, then rail input enabled.

## Hotspots
- 8 hotspots from `HOTSPOTS` placed by `area` (lounge: staff-picks on the back-bar shelf left of the signs, collection-2021 on the bar counter right of the barrel; school/court ones on props in those rooms).
- Rendered as `<Billboard>` sprite 0.28m, gentle float (y ± 0.03, 2.4s sine) + slow spin of the gem texture isn't possible → instead scale pulse 1 → 1.06. Additive glow: a second larger sprite at 40% opacity.
- Hover: swap to `hotspot-hover.webp`, scale 1.25 (200ms), `document.body.style.cursor = "pointer"`, call `onHotspotHover(id)`; out → `onHotspotHover(null)`.
- Click → `onHotspotClick(id)`. Visited ones stay but at 60% opacity.
- Only interactive when `phase === "explore"` and not `dimmed`.

## Dimming
- `dimmed` true → tween a full-screen black overlay plane in front of the camera (or scene exposure) so brightness ≈35% over 600ms linear; false → back to 100%.

## Canvas events
- `onPointerEnter/Leave` of the canvas wrapper → `onPointerOverCanvas`.
- Use drei `useProgress` → `onLoadProgress(progress/100)`; wrap content in `<Suspense>`.

## Responsive
- Canvas always fills its parent. On portrait (aspect < 1) raise fov to 65 so the framing keeps the bar in view.
