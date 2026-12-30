import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { checkPages } from "@/lib/check-pages";
import { checkByKey, checkPath, type CheckKey } from "@/lib/checks";
import { CheckTile } from "./iso-tile";

export function CheckCard({ check, heading: Heading = "h2" }: { check: CheckKey; heading?: "h2" | "h3" }) {
  const { name, asks } = checkByKey[check];
  const { question, collect, get } = checkPages[check];
  return (
    <article className="check-card">
      <div className="check-card-art" style={{ background: `var(--color-${check}-soft)` }}><CheckTile check={check} /></div>
      <div className="check-card-body">
        <div><Heading>{name}</Heading><p>{question}</p></div>
        <dl className="facts-list">
          <div><dt>We collect</dt><dd>{collect}</dd></div>
          <div><dt>We ask</dt><dd>{asks}</dd></div>
          <div><dt>You get</dt><dd>{get}</dd></div>
        </dl>
        <Link className="text-link text-brand-dark" href={checkPath(check)} aria-label={`More on the ${name.toLowerCase()} check`}>More on this check<ArrowRight size={18} aria-hidden /></Link>
      </div>
    </article>
  );
}
