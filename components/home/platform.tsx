import type { CSSProperties, ReactNode } from "react";
import { Check, ChevronRight, FileWarning, Send, Sheet, ShieldCheck, TriangleAlert } from "lucide-react";
import { CandidatePhone } from "@/components/candidate-phone";
import { StatusPill } from "@/components/status";
import { checkByKey, checkColor, type CheckKey } from "@/lib/checks";

function Cell({ title, text, className = "", children }: { title: string; text: string; className?: string; children: ReactNode }) {
  return (
    <article className={`cell ${className}`}>
      <div className="cell-text"><h3>{title}</h3><p>{text}</p></div>
      <div className="cell-visual">{children}</div>
    </article>
  );
}

const joiners = [
  ["Priya Sharma", "priya", "214"],
  ["Rohan Kulkarni", "rohan", "871"],
  ["Ananya Iyer", "ananya", "530"],
  ["Imran Khan", "imran", "946"],
  ["Meera Desai", "meera", "102"],
];

const lot: [CheckKey, string][] = [["identity", "2 IDs"], ["education", "1 degree"], ["employment", "3 jobs"], ["reference", "2 people"], ["court", ""]];

const waiting = [
  { icon: FileWarning, background: "var(--color-insufficient-soft)", color: "var(--color-insufficient)", title: "3 people need a clearer document", text: "Ask them to send it again" },
  { icon: TriangleAlert, background: "var(--color-discrepancy-soft)", color: "var(--color-discrepancy)", title: "2 discrepancies to review", text: "See what the source said" },
  { icon: Send, background: "var(--color-brand-soft)", color: "var(--color-brand-dark)", title: "5 links have expired", text: "Create new ones" },
];

export function Platform() {
  return (
    <section className="platform" id="platform">
      <div className="wrap">
        <div className="section-head">
          <h2>One platform, from the offer letter to the final report</h2>
          <p>Your team sets the checks, candidates fill in the details, and we go to the source.</p>
        </div>
        <div className="bento">
          <Cell className="wide" title="Add a whole batch at once" text="Upload up to 500 people in one sheet, or type them in one at a time.">
            <div className="upload" role="img" aria-label="A spreadsheet of people being added to a lot">
              <div className="upload-head"><span>Name</span><span>Email</span><span>Mobile</span></div>
              {joiners.map(([name, email, mobile], i) => (
                <div key={name} className="upload-row" style={{ "--d": `${(i * 0.35).toFixed(2)}s` } as CSSProperties}>
                  <span>{name}</span><span>{email}@example.com</span><span>98•••••{mobile}</span>
                  <i><Check size={12} strokeWidth={3} color="var(--color-cleared)" /></i>
                </div>
              ))}
              <div className="upload-foot"><span><Sheet size={18} color="var(--color-cleared)" />january-joiners.xlsx</span><b>Add 40 employees</b></div>
            </div>
          </Cell>
          <Cell title="A checklist for every role" text="Group people into lots. Each lot has its own checks and counts.">
            <div className="lot-card" role="img" aria-label="Checks switched on for the Engineering lot">
              <p>Engineering, January</p>
              {lot.map(([key, count]) => {
                const { icon: Icon, name } = checkByKey[key];
                return (
                  <div key={key}>
                    <span className="icon-tile" style={checkColor(key)}><Icon size={15} /></span>
                    {name}<small>{count}</small><i className={`switch ${count ? "on" : ""}`} />
                  </div>
                );
              })}
            </div>
          </Cell>
          <Cell title="Know what’s stuck, and why" text="Everything that needs your team sits in one list.">
            <div className="waiting-card" role="img" aria-label="Checks waiting on your team">
              <p>Waiting on you<small>These checks can’t move until you act.</small></p>
              {waiting.map(({ icon: Icon, background, color, title, text }) => (
                <div key={title}>
                  <span className="icon-tile" style={{ background, color }}><Icon size={17} /></span>
                  <span><b>{title}</b><small>{text}</small></span>
                  <ChevronRight size={16} color="var(--color-muted)" />
                </div>
              ))}
            </div>
          </Cell>
          <Cell className="blue" title="Candidates do it on their phone" text="A private link, one short step at a time. It saves as they go.">
            <CandidatePhone />
          </Cell>
          <Cell title="Reports ready to file" text="One person, a whole lot or everyone.">
            <div className="report-stack" role="img" aria-label="A finished report as a PDF">
              <div className="report-page is-back" />
              <div className="report-page">
                <div className="report-brand"><b><ShieldCheck size={14} strokeWidth={2.4} color="var(--color-brand)" />BGV</b></div>
                <small>Background verification report</small>
                <h4>Priya Sharma</h4>
                {["Identity", "Education", "Employment", "Address"].map((name) => (
                  <div key={name} className="report-line"><span>{name}</span><StatusPill status="cleared" /></div>
                ))}
              </div>
            </div>
          </Cell>
        </div>
      </div>
    </section>
  );
}
