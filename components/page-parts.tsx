import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ChevronRight, Plus } from "lucide-react";

/** Keeps "white-collar" and "blue-collar" on one line in large headings. */
export function noBreak(text: string) {
  return text.split(/((?:white|blue)-collar)/i).map((part, i) => (i % 2 ? <span key={i} className="whitespace-nowrap">{part}</span> : part));
}

export type Crumb = { name: string; href?: string };

export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  return (
    <nav className="breadcrumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {trail.map(({ name, href }, i) => (
        <span key={name} className="contents">
          <ChevronRight size={14} aria-hidden />
          {href ? <Link href={href}>{name}</Link> : <span aria-current={i === trail.length - 1 ? "page" : undefined}>{name}</span>}
        </span>
      ))}
    </nav>
  );
}

/** The blue or navy opening of a check or solution page. */
export function Banner({ trail, title, lead, navy = false, demo = true, children, artClass = "" }: { trail: Crumb[]; title: string; lead: string; navy?: boolean; demo?: boolean; children: ReactNode; artClass?: string }) {
  return (
    <section className={`banner ${navy ? "is-navy" : ""}`}>
      <span className="silk opacity-50" aria-hidden="true" />
      <div className="wrap">
        <div>
          <Breadcrumbs trail={trail} />
          <h1>{noBreak(title)}</h1>
          <p className="lead">{lead}</p>
          {demo && <Link className="btn-white mt-0" href="/book-a-demo">Book a demo<ArrowRight size={18} aria-hidden /></Link>}
        </div>
        <div className={artClass}>{children}</div>
      </div>
    </section>
  );
}

export function PageHead({ trail, title, lead, children }: { trail: Crumb[]; title: string; lead?: string; children?: ReactNode }) {
  return (
    <div className="page-head">
      <Breadcrumbs trail={trail} />
      <h1>{noBreak(title)}</h1>
      {lead && <p className="lead">{lead}</p>}
      {children}
    </div>
  );
}

export function Section({ title, text, tinted = false, children }: { title: string; text?: ReactNode; tinted?: boolean; children: ReactNode }) {
  return (
    <section className={`section ${tinted ? "tinted" : ""}`}>
      <div className="wrap">
        <div className="section-head"><h2>{noBreak(title)}</h2>{text && <p>{text}</p>}</div>
        {children}
      </div>
    </section>
  );
}

/** A heading on the left and its content on the right. */
export function SplitSection({ title, text, tinted = false, className = "section", children }: { title: string; text?: ReactNode; tinted?: boolean; className?: string; children: ReactNode }) {
  return (
    <section className={`${className} ${tinted ? "tinted" : ""}`}>
      <div className="wrap split">
        <div><h2>{noBreak(title)}</h2>{text && <div className="mt-[18px] text-lg text-body">{text}</div>}</div>
        {children}
      </div>
    </section>
  );
}

export function Steps({ items }: { items: [title: string, text: string][] }) {
  return <ol className="steps">{items.map(([title, text], i) => <li key={title}><h3>{i + 1}. {title}</h3><p>{text}</p></li>)}</ol>;
}

export function Questions({ items }: { items: [question: string, answer: string][] }) {
  return (
    <div className="faq">
      {items.map(([question, answer], i) => (
        <details key={question} open={i === 0}>
          <summary>{question}<Plus size={20} aria-hidden /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CallToAction({ title = "See it with your own roles", text = "Tell us who you hire and how many. We’ll show you the checks that fit.", children }: { title?: string; text?: string; children?: ReactNode }) {
  return (
    <section className="wrap cta-wrap mt-24">
      <div className="cta">
        {children ?? <span className="silk opacity-70" aria-hidden="true" />}
        <h2>{noBreak(title)}</h2>
        <p>{text}</p>
        <Link className="btn-white" href="/book-a-demo">Book a demo<ArrowRight size={18} aria-hidden /></Link>
      </div>
    </section>
  );
}
