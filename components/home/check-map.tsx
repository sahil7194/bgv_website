"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { IsoIcon, IsoSlab } from "@/components/iso-tile";
import { checkByKey, checks, type CheckKey } from "@/lib/checks";

const cells: Record<CheckKey | "hub", [number, number]> = {
  identity: [-1, -1], education: [0, -1], employment: [1, -1], address: [1, 0], court: [1, 1], police: [0, 1], reference: [-1, 1], document: [-1, 0], hub: [0, 0],
};
const place = ([i, j]: [number, number]) => ({ x: Math.round((i - j) * 115.28 * 10) / 10, y: Math.round((i + j) * 66.56 * 10) / 10 });
/** Drawn back to front, so nearer tiles cover the ones behind. */
const drawOrder = (Object.keys(cells) as (CheckKey | "hub")[]).sort((a, b) => cells[a][0] + cells[a][1] - cells[b][0] - cells[b][1]);

/** The eight checks around one candidate record. It tours them until someone picks one. */
export function CheckMap() {
  const [selected, setSelected] = useState<CheckKey>("identity");
  const [touring, setTouring] = useState(true);

  useEffect(() => {
    if (!touring || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => {
      setSelected((now) => checks[(checks.findIndex((c) => c.key === now) + 1) % checks.length].key);
    }, 2600);
    return () => clearInterval(timer);
  }, [touring]);

  return (
    <section className="check-map" id="checks">
      <div className="wrap">
        <div className="section-head">
          <h2>Eight checks, each confirmed at the source</h2>
          <p>We go to whoever holds the record, then add their answer to the candidate’s file.</p>
        </div>
        <div className="check-map-grid">
          <div className="check-map-art">
            <svg viewBox="-292 -205 584 410" width="100%" role="img" aria-label="Eight sources connected to one candidate record">
              {checks.map(({ key }) => {
                const { x, y } = place(cells[key]);
                const d = `M${x} ${y + 14}L0 14`;
                return <g key={key} className={selected === key ? "is-active" : ""}><path d={d} className="beam" /><path d={d} className="beam-flow" /></g>;
              })}
              {drawOrder.map((key) => {
                if (key === "hub")
                  return (
                    <g key={key} className="map-hub">
                      <IsoSlab half={56} top="var(--color-brand)" side="#003f9e" edge="#6aa8ff" depth={24} />
                      <IsoIcon icon={ShieldCheck} color="#ffffff" scale={2.7} />
                    </g>
                  );
                const { x, y } = place(cells[key]);
                return (
                  <g key={key} transform={`translate(${x} ${y})`}>
                    <g className={`map-tile ${selected === key ? "is-raised" : ""}`}>
                      <IsoSlab half={43} />
                      <IsoIcon icon={checkByKey[key].icon} color={`var(--color-${key})`} scale={2} />
                    </g>
                  </g>
                );
              })}
            </svg>
          </div>
          <ul>
            {checks.map(({ key, name, icon: Icon, asks }) => (
              <li key={key}>
                <button type="button" className={selected === key ? "is-selected" : ""} aria-pressed={selected === key} onClick={() => { setSelected(key); setTouring(false); }}>
                  <span className="icon-tile"><Icon size={18} aria-hidden /></span>
                  <b>{name}</b>
                  <span>{asks}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
        <Link className="text-link mt-[34px]" href="/checks">Compare all eight checks<ArrowRight size={18} aria-hidden /></Link>
      </div>
    </section>
  );
}
