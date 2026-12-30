import type { ReactNode } from "react";
import { company } from "@/lib/company";
import { ArticleLayout } from "./article-layout";
import { Breadcrumbs } from "./page-parts";
import { StructuredData } from "./structured-data";

export function LegalPage({ path, name, note, sections }: { path: string; name: string; note: ReactNode; sections: { title: string; body: ReactNode }[] }) {
  const trail = [{ name }];
  return (
    <div className="wrap">
      <StructuredData path={path} trail={trail} />
      <div className="page-head pb-0">
        <div className="article-head">
          <Breadcrumbs trail={trail} />
          <h1>{name}</h1>
          <p className="byline">Last updated {company.policyUpdated}</p>
        </div>
      </div>
      <ArticleLayout note={note} sections={sections.map((s, i) => ({ ...s, id: `section-${i + 1}` }))} />
    </div>
  );
}
