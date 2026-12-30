import type { LucideIcon } from "lucide-react";
import { checkByKey, type CheckKey } from "@/lib/checks";

/** Lays flat artwork on the ground plane of an isometric view. */
const ground = (drop = 0) => `matrix(.866,.5,-.866,.5,0,${drop})`;

export function IsoSlab({ half, top = "#ffffff", side = "#9fb4d6", edge = "#ffffff", depth = 16 }: { half: number; top?: string; side?: string; edge?: string; depth?: number }) {
  const box = { x: -half, y: -half, width: half * 2, height: half * 2, rx: 17 };
  const layers = Array.from({ length: depth / 2 }, (_, i) => depth - i * 2);
  return (
    <>
      {layers.map((drop) => (
        <rect key={drop} {...box} transform={ground(drop)} fill={side} />
      ))}
      <rect {...box} transform={ground()} fill={top} stroke={edge} strokeWidth={1.5} />
    </>
  );
}

export function IsoIcon({ icon: Icon, color, scale }: { icon: LucideIcon; color: string; scale: number }) {
  return (
    <g transform={`${ground()} scale(${scale}) translate(-12,-12)`}>
      <Icon size={24} strokeWidth={1.6} color={color} />
    </g>
  );
}

/** One raised tile carrying the icon of a check. */
export function CheckTile({ check, tinted = false }: { check: CheckKey; tinted?: boolean }) {
  const color = `var(--color-${check})`;
  return (
    <svg viewBox="-80 -52 160 122" width="100%" aria-hidden="true">
      <IsoSlab half={43} top={tinted ? `var(--color-${check}-soft)` : undefined} side={tinted ? `color-mix(in srgb, ${color} 55%, white)` : undefined} />
      <IsoIcon icon={checkByKey[check].icon} color={color} scale={2} />
    </svg>
  );
}

/** A stack of three tiles, used for article pictures. */
export function IsoStack({ icon, color, background }: { icon: LucideIcon; color: string; background: string }) {
  const under = `color-mix(in srgb, ${color} 75%, black)`;
  return (
    <svg viewBox="-150 -120 300 240" width="100%" height="100%" aria-hidden="true" preserveAspectRatio="xMidYMid slice" style={{ background }}>
      <g transform="translate(0 30)">
        <IsoSlab half={62} top={color} side={under} depth={18} />
      </g>
      <IsoSlab half={62} top={color} side={under} depth={18} />
      <g transform="translate(0 -30)">
        <IsoSlab half={62} side="#b7c8e4" depth={18} />
        <IsoIcon icon={icon} color={color} scale={2.9} />
      </g>
    </svg>
  );
}
