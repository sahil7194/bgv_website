import type { ReactNode } from "react";

/** Long text with a list of its sections alongside. */
export function ArticleLayout({ sections, note }: { sections: { id: string; title: string; body: ReactNode }[]; note?: ReactNode }) {
  return (
    <div className="article-layout">
      <nav className="toc" aria-labelledby="on-this-page">
        <b id="on-this-page">On this page</b>
        {sections.map(({ id, title }) => <a key={id} href={`#${id}`}>{title}</a>)}
      </nav>
      <div className="prose">
        {note && <p className="draft-note">{note}</p>}
        {sections.map(({ id, title, body }) => (
          <section key={id} aria-labelledby={id}><h2 id={id}>{title}</h2>{body}</section>
        ))}
      </div>
    </div>
  );
}
