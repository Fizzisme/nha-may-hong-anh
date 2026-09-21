import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const HEXAGON_MASK_ID = "fc-hexagon-mask";
const HEXAGON_PATH = "M3.22 12L24 0l20.78 12v24L24 48 3.22 36z";

/** Render once per page; masked hexagons clip their doubled stroke to the inside edge. */
export function HexagonMaskDefs() {
  return (
    <svg aria-hidden width="0" height="0" className="absolute">
      <defs>
        <mask id={HEXAGON_MASK_ID}>
          <path d="M3.22,12,24,0,44.78,12V36L24,48,3.22,36Z" fill="#fff" />
        </mask>
      </defs>
    </svg>
  );
}

export function HexagonIcon({ strokeWidth = 2, ...props }: IconProps & { strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden {...props}>
      <g mask={`url(#${HEXAGON_MASK_ID})`}>
        <path
          d={HEXAGON_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          vectorEffect="non-scaling-stroke"
        />
      </g>
    </svg>
  );
}

export function CrossIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 16 16" aria-hidden {...props}>
      <path d="M4 4l8 8m0-8l-8 8" fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function JdComplexLogo(props: IconProps) {
  return (
    <svg viewBox="0 0 76 76.01" aria-hidden {...props}>
      <g fill="currentColor">
        <path d="M35.06 33.34a.69.69 0 00.2.13.59.59 0 00.23 0 .59.59 0 00.23 0 .53.53 0 00.2-.13.5.5 0 00.13-.19.59.59 0 00.05-.23V20.71a.69.69 0 000-.24.67.67 0 00-.14-.19.57.57 0 00-.21-.13.5.5 0 00-.24 0 .59.59 0 00-.23 0 .62.62 0 00-.32.32.59.59 0 000 .23v12.2a.59.59 0 000 .23.56.56 0 00.1.21z" />
        <path d="M0 0v76h76V0zm42.64 15.94h6.94l1.3 9.85 1.29-9.85h7V37.7h-5.28v-9.84l-1.2 9.84h-3.52l-1.29-9.84v9.84h-5.24zm-13.06 4.48c0-3.14 1.51-4.66 4.66-4.66h2.49c3.13 0 4.64 1.52 4.65 4.66v12.8c0 3.14-1.52 4.67-4.65 4.67h-2.49c-3.15 0-4.66-1.53-4.66-4.67zm-12.51 1.37c0-3.54.74-6.06 5.28-6.06h1.56c3.21 0 4.36 2.52 4.36 6.1v2h-4.8V20.6a.54.54 0 00-.16-.36.52.52 0 00-.37-.16.57.57 0 00-.41.14.58.58 0 00-.19.38v12a.63.63 0 00.17.39.59.59 0 00.4.16h5.36v4.55h-6.42c-3.13 0-4.78-2.33-4.78-5.87zm11.24 26c0 3.13-1.22 4.66-4.36 4.66h-1.62v8.48h-5.28V39.12H24c3.14 0 4.36 1.52 4.36 4.66zm8.79 13.06h-7.81V39.09h5.26v17.25h2.55zm9.24 0h-8.25V39.09h8.19v4.45h-3.35v4h3.2V52h-3.2v4.3h3.41zm7.63 0l-1-5.59-1.1 5.59h-4.6l2.78-10.5-2.7-11.24h5.25l.92 5.5 1.14-5.5h4.59l-2.74 10.5 2.78 11.24z" />
        <path d="M22.86 43.32h-.54v5.14h.54a.54.54 0 00.4-.18.57.57 0 00.16-.41v-4a.57.57 0 00-.16-.41.54.54 0 00-.4-.14z" />
      </g>
    </svg>
  );
}

export function SoundIcon({ muted = false, ...props }: IconProps & { muted?: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden {...props}>
      <path fill="none" stroke="currentColor" d="M11.29 16.6v-9l-6 2v5l6 2z" />
      <path
        d="M15.29 8.6a5 5 0 010 7"
        fill="none"
        stroke="currentColor"
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={muted ? 100 : 0}
        className="transition-[stroke-dashoffset] duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
      />
      <path
        d="M13.42 12.15h4"
        fill="none"
        stroke="currentColor"
        pathLength={100}
        strokeDasharray={100}
        strokeDashoffset={muted ? 0 : 100}
        className="transition-[stroke-dashoffset] duration-[400ms] ease-[cubic-bezier(0.25,0.46,0.45,0.94)]"
      />
    </svg>
  );
}

export function MoveArrowsIcon(props: IconProps) {
  return (
    <svg viewBox="0 0 70 20" aria-hidden {...props}>
      <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}>
        <path d="M68 10.25l-7.13 7m7.13-7l-7.13-7m7.13 7H51.5M2 10.25l7.13-7m-7.13 7l7.13 7m-7.13-7h16.5" />
      </g>
    </svg>
  );
}

export type AreaId = "lounge" | "school" | "court";

export function MiniMapIcon({ active, ...props }: IconProps & { active: AreaId }) {
  const room = (id: AreaId) => (id === active ? "opacity-100" : "opacity-0");
  return (
    <svg viewBox="0 0 104 40" aria-hidden {...props}>
      <path
        className={`${room("lounge")} transition-opacity duration-300`}
        d="M65.94 20l-10.66 4 18.11 6.82 10.66-4-9.28-3.49 3-1.13-8.83-3.32z"
        fill="#ffcc06"
        fillRule="evenodd"
      />
      <path
        className={`${room("school")} transition-opacity duration-300`}
        fill="#ffcc06"
        d="M28.01 10.33l31.97 12.04-4.58 1.73-31.98-12.04 4.59-1.73z"
      />
      <path
        className={`${room("court")} transition-opacity duration-300`}
        fill="#ffcc06"
        d="M23.54 12.01l19.02 7.17-21.31 8.03-19.03-7.17 21.32-8.03z"
      />
      <g>
        <path fill="none" stroke="#eae8db" strokeWidth={1.3} opacity={0.3} d="M52.19 38.87L2.22 20.04l50.2-18.9 49.97 18.82-50.2 18.91z" />
        <path
          fill="#eae8db"
          d="M21.18 27.18l-.61.23h1.21zM2.22 20l-.61-.23v.46zm40.16-.84L43 19h-1.23zm31 11.68l-.61.23H74zm4-1.51l.61-.23H76.8zm0 0l-.6.23H78zm6.65-2.51l.61.23v-.46zm-9.28-3.49l-.61-.23v.46zm3-1.13l.61.23V22zm-8.83-3.32l.61-.23h-1.22zm-6.65 2.5l-.6-.22v.45zm0 0l.6.23v-.41zm-2.41.91l-.61.23h1.22zM28 10.33l.6-.23h-1.2zm-4.59 1.73l-.61-.23v.46zm0 0l.61.23v-.46zM21.78 27l-19-7.14-1.22.46 19 7.14zm20-8l-21.2 8 1.21.46 21.21-8zM74 30.65L43 19l-1.22.46 31 11.68zm2.8-1.51l-4 1.51 1.22.46 4-1.51zm1.21 0l-1.21.46zm5.43-2.51l-6.64 2.51 1.2.46 6.65-2.51zm-9.28-3l9.28 3.49 1.22-.46-9.28-3.49zm3-1.58l-3 1.12 1.22.46 3-1.13zm-8.83-2.87l8.83 3.32 1.2-.5-8.83-3.33zm-5.43 2.5l6.65-2.5-1.22-.46-6.66 2.48zm0-.45l-1.21.45zm-2.4 1.36l2.4-.91-1.21-.45-2.41.9zm-33.08-12l31.86 12 1.22-.46-31.87-12zM24 12.29l4.58-1.73-1.18-.46-4.59 1.73zm0-.46l-1.22.46zM2.83 20.27l21.2-8-1.22-.46-21.2 8z"
        />
        <path d="M2.22 14.26l25.85-9.72v5.83L2.22 20.1z" fill="#cccab8" />
        <path d="M59.84 16.53l-31.77-12v5.83l31.77 12z" fill="#eae8db" />
        <path d="M59.84 16.53l9.07-3.4V19l-9.07 3.41z" fill="#cccab8" />
        <path d="M77.75 16.45l-8.83-3.32V19l8.83 3.33z" fill="#eae8db" />
        <path
          d="M77.75 16.45l-3.08 1.06v5.83l3.08-1.05zM70.39 17.37l1.21.45a1.61 1.61 0 011 1.41.68.68 0 01-1 .69l-1.21-.45a1.61 1.61 0 01-1-1.41.68.68 0 011-.69z"
          fill="#cccab8"
        />
        <path d="M74 18.66l1.22.45a1.64 1.64 0 011 1.42.69.69 0 01-1 .69L74 20.77a1.64 1.64 0 01-1-1.42.69.69 0 011-.69z" fill="#cccab8" />
        <path d="M84.07 21.05l-9.4-3.54v5.83l9.24 3.49z" fill="#eae8db" />
      </g>
    </svg>
  );
}
