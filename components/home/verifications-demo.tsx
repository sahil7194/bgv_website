"use client";

import { useState, type CSSProperties } from "react";
import { Check, Clock, Download, FileDown, LayoutDashboard, ListChecks, Search, Send, ShieldCheck, UserPlus } from "lucide-react";
import { StatusDot, StatusPill } from "@/components/status";
import { checks } from "@/lib/checks";
import type { StatusKey } from "@/lib/statuses";

const menu = [
  [LayoutDashboard, "Dashboard"],
  [ListChecks, "All verifications"],
  [UserPlus, "Add employees"],
  [Send, "Candidate invites"],
  [FileDown, "Reports"],
] as const;

type Filter = "all" | StatusKey;

const filters: { key: Filter; label: string; count: number }[] = [
  { key: "all", label: "All", count: 40 },
  { key: "cleared", label: "Cleared", count: 26 },
  { key: "progress", label: "In progress", count: 9 },
  { key: "insufficient", label: "Insufficient", count: 3 },
  { key: "discrepancy", label: "Discrepancy", count: 2 },
];

/** One letter for each check: cleared, progress, insufficient, discrepancy, "-" not asked for. A number turns from in progress to cleared, that many beats in. */
const people: { initials: string; name: string; lot: string; checks: string; overall: StatusKey; tint: string }[] = [
  { initials: "PS", name: "Priya Sharma", lot: "Engineering, January", checks: "cccc--cc", overall: "cleared", tint: "#dbe8ff" },
  { initials: "RK", name: "Rohan Kulkarni", lot: "Engineering, January", checks: "ccdcc-pc", overall: "discrepancy", tint: "#d8f5e6" },
  { initials: "AI", name: "Ananya Iyer", lot: "Finance, January", checks: "c0cccc1p", overall: "progress", tint: "#ffe9c9" },
  { initials: "IK", name: "Imran Khan", lot: "Delivery partners, Pune", checks: "c--ipc--", overall: "insufficient", tint: "#e6e0ff" },
  { initials: "MD", name: "Meera Desai", lot: "Finance, January", checks: "cccccc-c", overall: "cleared", tint: "#ffdcec" },
  { initials: "VS", name: "Vikram Singh", lot: "Delivery partners, Pune", checks: "c--c2p--", overall: "progress", tint: "#d3f4fa" },
];

const letters: Record<string, StatusKey> = { c: "cleared", p: "progress", i: "insufficient", d: "discrepancy" };

function CheckDot({ mark }: { mark: string }) {
  if (mark === "-") return <span className="dot dot-none"><span className="sr-only">Not asked for</span>–</span>;
  if (letters[mark]) return <StatusDot status={letters[mark]} />;
  return (
    <span className="dot dot-live" style={{ "--d": `${(Number(mark) * 1.7).toFixed(1)}s` } as CSSProperties}>
      <span className="dot" style={{ background: "var(--color-progress-soft)", color: "var(--color-progress)" }}><Clock size={13} strokeWidth={2.4} aria-hidden /></span>
      <span className="dot dot-done" style={{ background: "var(--color-cleared-soft)", color: "var(--color-cleared)" }}><Check size={13} strokeWidth={2.8} aria-hidden /></span>
    </span>
  );
}

/** A working sample of the client portal's "All verifications" screen. The people are made up. */
export function VerificationsDemo() {
  const [filter, setFilter] = useState<Filter>("all");

  return (
    <div className="portal">
      <div className="portal-side" aria-hidden="true">
        <b><ShieldCheck size={18} strokeWidth={2.4} />BGV</b>
        {menu.map(([Icon, label]) => (
          <span key={label} className={label === "All verifications" ? "on" : ""}><Icon size={16} />{label}</span>
        ))}
      </div>
      <div className="portal-main">
        <div className="portal-top">
          <p>All verifications</p>
          <span className="portal-search" aria-hidden="true"><Search size={15} />Search name, email or mobile</span>
        </div>
        <div className="portal-tabs" role="group" aria-label="Filter the sample by status">
          {filters.map(({ key, label, count }) => (
            <button key={key} type="button" className={filter === key ? "on" : ""} aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {label}<span>{count}</span>
            </button>
          ))}
        </div>
        <div className="portal-head" aria-hidden="true">
          <span>Employee</span>
          <span className="check-dots">{checks.map(({ key, name, icon: Icon }) => <span key={key} title={name}><Icon size={15} /></span>)}</span>
          <span>Overall</span>
          <span>Report</span>
        </div>
        <ul className="portal-rows" aria-label="Sample verifications">
          {people.map((person) => (
            <li key={person.name} className={filter === "all" || filter === person.overall ? "" : "is-hidden"}>
              <span className="person">
                <span className="avatar" style={{ background: person.tint }} aria-hidden="true">{person.initials}</span>
                <span><b>{person.name}</b><small>{person.lot}</small></span>
              </span>
              <span className="check-dots">{[...person.checks].map((mark, i) => <CheckDot key={checks[i].key} mark={mark} />)}</span>
              <span><StatusPill status={person.overall} /></span>
              <span className="report-cell">
                {person.overall === "cleared" || person.overall === "discrepancy" ? <span><Download size={14} aria-hidden />PDF</span> : <i>Not ready</i>}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
