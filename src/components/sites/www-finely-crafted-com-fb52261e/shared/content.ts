import type { AreaId } from "./icons";

export const ASSET_BASE = "/sites/www-finely-crafted-com-fb52261e/root-8a5edab2";

export const asset = (path: string) => `${ASSET_BASE}/${path}`;

export const COLORS = {
  ink: "#000104",
  cream: "#eae8db",
  card: "#e5e3d3",
  honey: "#ffcb05",
} as const;

export interface Area {
  id: AreaId;
  index: number;
  label: string;
  ambience: string;
}

export const AREAS: Area[] = [
  { id: "lounge", index: 1, label: "Jack Honey Bar", ambience: "audio/ssxjd_ws_sfx_bar_v001.ogg" },
  { id: "school", index: 2, label: "Shoe School", ambience: "audio/ssxjd_ws_sfx_school_v003.ogg" },
  { id: "court", index: 3, label: "The Court", ambience: "audio/ssxjd_ws_sfx_court_v002.ogg" },
];

export type HotspotId =
  | "staff-picks"
  | "sweepstakes"
  | "collab-2019-2020"
  | "production"
  | "collection-2021"
  | "collab-2018"
  | "design-board"
  | "materials";

export interface Hotspot {
  id: HotspotId;
  title: string;
  cta: string;
  /** Only "staff-picks" (recipes carousel) is built; others open a placeholder. */
  hasDetail: boolean;
  /** Only staff-picks / collection-2021 were confirmed in the lounge; the rest are approximated. */
  area: AreaId;
}

// Order matches the original honey progress nav (left cluster → right cluster).
export const HOTSPOTS: Hotspot[] = [
  { id: "staff-picks", title: "Staff Picks", cta: "Discover", hasDetail: true, area: "lounge" },
  { id: "sweepstakes", title: "Sweepstakes", cta: "Enter here", hasDetail: false, area: "court" },
  { id: "collab-2019-2020", title: "2019-2020 Collab", cta: "View Lookbook", hasDetail: false, area: "school" },
  { id: "production", title: "Production", cta: "Discover", hasDetail: false, area: "school" },
  { id: "collection-2021", title: "2021 collection", cta: "Lookbook", hasDetail: false, area: "lounge" },
  { id: "collab-2018", title: "2018 Collab", cta: "View Lookbook", hasDetail: false, area: "court" },
  { id: "design-board", title: "Design Board", cta: "Explore", hasDetail: false, area: "school" },
  { id: "materials", title: "Materials", cta: "Specs.", hasDetail: false, area: "school" },
];

export interface Recipe {
  slug: string;
  /** "\n" marks the source's <br>; rendered uppercase. */
  title: string;
}

export const RECIPES: Recipe[] = [
  { slug: "jack-honey-ginger", title: "Jack Honey\n& Ginger" },
  { slug: "tennessee-honey-lemonade", title: "Tennessee Honey\n& Lemonade" },
  { slug: "tennessee-honey-ginger-beer", title: "Tennessee Honey\n& Ginger Beer" },
  { slug: "jack-and-coke", title: "Jack\n& Coke" },
  { slug: "jack-honey-smash", title: "Jack Honey\nSmash" },
];

export const RECIPES_INITIAL_INDEX = 2;

export const recipeImage = (slug: string) => asset(`asset/recipe/${slug}/preview-card.webp`);

export const AUDIO = {
  music: "audio/ssxjd_ws_musicLoop1_sunfall_v002.ogg",
  click: "audio/ssxjd_ws_UI_generalClick_v002.ogg",
  hover: "audio/ssxjd_ws_UI_generalHover_v005.ogg",
  hoverHotspot: "audio/ssxjd_ws_UI_hoverGoldDiamond_v002.ogg",
  hoverBee: "audio/ssxjd_ws_UI_hoverBee_v002.ogg",
  transitionIn: "audio/ssxjd_ws_UI_transition1_v002.ogg",
  transitionOut: "audio/ssxjd_ws_UI_transition2_v002.ogg",
} as const;

export type AppPhase = "preloader" | "intro" | "explore";
