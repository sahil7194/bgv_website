import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { PageHead } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata, pages } from "@/lib/pages";

export const metadata = pageMetadata("/site-map");

const trail = [{ name: "Site map" }];
const groups = [...new Set(pages.map((page) => page.group))];

export default function SiteMapPage() {
  return (
    <div className="wrap">
      <StructuredData path="/site-map" trail={trail} />
      <PageHead trail={trail} title="Site map" />
      <div className="sitemap-grid">
        {groups.map((group) => (
          <section key={group}>
            <h2>{group}</h2>
            <ul>
              {pages.filter((page) => page.group === group).map(({ path, name }) => (
                <li key={path}><Link href={path}>{name}<ChevronRight size={16} color="var(--color-faint)" aria-hidden /></Link></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
