import { absoluteUrl, findPage } from "@/lib/pages";
import type { Crumb } from "./page-parts";

const organization = { "@type": "Organization", "@id": absoluteUrl("/") + "/#organization", name: "BGV", url: absoluteUrl("/"), logo: absoluteUrl("/icon.svg") };

/** Tells search engines what a page is and where it sits on the site. */
export function StructuredData({ path, trail = [] }: { path: string; trail?: Crumb[] }) {
  const { title, name, description, schema } = findPage(path);
  const url = absoluteUrl(path);
  const extra = {
    Service: { name, provider: { "@id": organization["@id"] }, areaServed: { "@type": "Country", name: "India" }, serviceType: name },
    BlogPosting: { headline: name, mainEntityOfPage: url, publisher: { "@id": organization["@id"] }, image: absoluteUrl(`/og/${path.slice(1).replaceAll("/", "--")}`) },
  }[schema as string] ?? { name: title };

  const graph: object[] = [organization, { "@type": schema, url, description, inLanguage: "en-IN", ...extra }];
  if (path === "/") graph.push({ "@type": "WebSite", name: "BGV", url, publisher: { "@id": organization["@id"] } });
  // Search engines need an address for every step but the last.
  const steps = trail.filter((crumb, i) => crumb.href || i === trail.length - 1);
  if (steps.length)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: [{ name: "Home", href: "/" }, ...steps].map((crumb, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: crumb.name,
        ...(crumb.href ? { item: absoluteUrl(crumb.href) } : i === steps.length ? { item: url } : {}),
      })),
    });

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c") }} />;
}
