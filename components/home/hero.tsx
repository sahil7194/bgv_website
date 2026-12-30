import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FlowLines } from "@/components/flow-lines";
import { VerificationsDemo } from "./verifications-demo";

const facts = [
  ["8", "checks on one platform"],
  ["500", "people in a single upload"],
  ["1", "form for each candidate"],
  ["2", "report formats, PDF and Excel"],
];

export function Hero() {
  return (
    <section>
      <div className="wrap hero-head">
        <h1>Background verification your hiring team runs from one place</h1>
        <div className="hero-side">
          <p>For office teams and field workforces. Add your people, follow eight kinds of check, and get a report you can act on.</p>
          <div className="btn-row">
            <Link className="btn-primary" href="/book-a-demo">Book a demo<ArrowRight size={18} aria-hidden /></Link>
            <a className="btn-outline" href="#platform">See the platform</a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <div className="stage">
          <FlowLines />
          <VerificationsDemo />
          <div className="toast" aria-hidden="true">
            <span className="dot" style={{ background: "var(--color-cleared-soft)", color: "var(--color-cleared)" }}><Check size={14} strokeWidth={2.8} /></span>
            <span><b>Education cleared</b><small>Ananya Iyer, confirmed by the university</small></span>
          </div>
        </div>
        <dl className="facts">
          {facts.map(([number, label]) => (
            <div key={label}><dt>{label}</dt><dd>{number}</dd></div>
          ))}
        </dl>
      </div>
    </section>
  );
}
