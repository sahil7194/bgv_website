import { StatusPill } from "@/components/status";
import type { CheckKey } from "@/lib/checks";
import type { StatusKey } from "@/lib/statuses";
import { SampleRecord, type Sample } from "./sample-record";

const outcomes: [StatusKey, string][] = [
  ["cleared", "The source agrees with the candidate."],
  ["insufficient", "A document is missing or unreadable."],
  ["discrepancy", "The source says something different."],
];

export const employmentSample: Sample = {
  status: "discrepancy",
  remarks: "The employer confirmed the dates. They have the title as Developer, not Senior Developer.",
  columns: ["Candidate", "Employer"],
  rows: [["Title", "Senior Developer", "Developer"], ["Joined", "June 2021", "June 2021"], ["Left", "March 2024", "March 2024"], ["Type", "Full time", "Full time"]],
};

export function Mismatch({ check = "employment", sample = employmentSample, tinted = false }: { check?: CheckKey; sample?: Sample; tinted?: boolean }) {
  return (
    <section className={`mismatch ${tinted ? "tinted" : ""}`}>
      <div className="wrap mismatch-grid">
        <div className="mismatch-text">
          <h2>{sample.status === "discrepancy" ? "When something doesn’t match, you see exactly what" : "See what the source said, line by line"}</h2>
          <p>Every check ends in a clear status, with remarks from our team and the details the source gave. The hiring decision stays yours.</p>
          <ul>{outcomes.map(([status, text]) => <li key={status}><StatusPill status={status} /><span>{text}</span></li>)}</ul>
        </div>
        <SampleRecord check={check} sample={sample} />
      </div>
    </section>
  );
}
