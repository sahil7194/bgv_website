import { StatusPill } from "@/components/status";
import { checkByKey, checkColor, type CheckKey } from "@/lib/checks";
import type { StatusKey } from "@/lib/statuses";

export type Sample = {
  status: StatusKey;
  remarks: string;
  columns: [string, string];
  /** Label, then the two versions. Rows that differ are marked. */
  rows: [string, string, string][];
};

export function SampleRecord({ check, sample }: { check: CheckKey; sample: Sample }) {
  const { icon: Icon, name } = checkByKey[check];
  const flagged = sample.status === "discrepancy";
  return (
    <div className="record">
      <div className="record-head">
        <span className="icon-tile" style={checkColor(check)}><Icon size={18} aria-hidden /></span>
        <b>{name}</b>
        <StatusPill status={sample.status} />
      </div>
      <div className="record-remarks" style={flagged ? undefined : { background: "var(--color-surface)" }}>
        <small>Remarks from BGV</small>
        <p>{sample.remarks}</p>
      </div>
      <table className="compare">
        <thead>
          <tr className="compare-head"><th scope="col"><span className="sr-only">Detail</span></th>{sample.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
        </thead>
        <tbody>
          {sample.rows.map(([label, first, second]) => (
            <tr key={label} className={flagged && first !== second ? "compare-bad" : ""}><th scope="row">{label}</th><td>{first}</td><td><span>{second}</span></td></tr>
          ))}
        </tbody>
      </table>
      <small className="record-note">Sample record</small>
    </div>
  );
}
