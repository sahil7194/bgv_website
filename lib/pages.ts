import type { Metadata } from "next";
import { posts } from "@/content/posts";
import { checkPages } from "./check-pages";
import { checkPath, checks } from "./checks";
import { siteUrl } from "./company";

type SchemaType = "WebPage" | "CollectionPage" | "ContactPage" | "AboutPage" | "Service" | "Blog" | "BlogPosting";
type Group = "Product" | "Checks" | "Solutions" | "Blog" | "Help" | "Company and legal";

export type PageInfo = {
  path: string;
  /** The name used in links, the site map and sharing pictures. */
  name: string;
  title: string;
  description: string;
  schema: SchemaType;
  group: Group;
};

/** Every public page. Metadata, sitemap.xml, the site map page and sharing pictures all read from here. */
export const pages: PageInfo[] = [
  { path: "/", name: "Home", group: "Product", schema: "WebPage", title: "Background Verification for Office and Field Teams | BGV", description: "Run background checks for white-collar and blue-collar hires from one platform: identity, education, employment, address, court and police checks." },
  { path: "/book-a-demo", name: "Book a demo", group: "Product", schema: "ContactPage", title: "Book a Demo or Contact Our Team | BGV", description: "Tell us who you hire and how many. We’ll show you the platform with your own roles, suggest the checks that fit, and give you a price." },
  { path: "/checks", name: "All eight checks", group: "Checks", schema: "CollectionPage", title: "Background Check Types: 8 Checks for Employers | BGV", description: "Compare eight background checks: what we collect from the candidate, who we ask, and what you get for identity, education, employment, court and more." },
  ...checks.map(({ key }): PageInfo => ({ path: checkPath(key), name: checkPages[key].title, group: "Checks", schema: "Service", ...checkPages[key].seo })),
  { path: "/solutions/white-collar", name: "White-collar hiring", group: "Solutions", schema: "Service", title: "White-Collar Background Verification for Offices | BGV", description: "Background verification for office, IT, finance and management hires. Confirm identity, degrees, past employment and references before the joining date." },
  { path: "/solutions/blue-collar", name: "Blue-collar hiring", group: "Solutions", schema: "Service", title: "Blue-Collar Background Verification for Workforces | BGV", description: "Background verification for drivers, delivery partners, warehouse, plant and security staff. Check identity, address, court and police records in batches." },
  { path: "/blog", name: "All articles", group: "Blog", schema: "Blog", title: "Background Verification Guides for HR Teams | BGV Blog", description: "Plain guides on choosing background checks, reading reports, preparing candidates and handling personal data, for hiring teams in India." },
  ...posts.map((post): PageInfo => ({ path: `/blog/${post.slug}`, name: post.title, group: "Blog", schema: "BlogPosting", ...post.seo })),
  { path: "/candidates", name: "For candidates", group: "Help", schema: "WebPage", title: "For Candidates: What to Expect From Your Checks | BGV", description: "Got a verification link from your new employer? See which documents to keep ready, how the form works, and who sees your details." },
  { path: "/help", name: "Help and questions", group: "Help", schema: "WebPage", title: "Background Verification Help and Questions | BGV", description: "Answers for employers and candidates: which checks you can run, what each status means, how to add people, and what to do if a link has expired." },
  { path: "/about", name: "About", group: "Company and legal", schema: "AboutPage", title: "About BGV: Verification That Asks the Source", description: "BGV helps employers in India confirm what candidates tell them by going to the universities, employers, courts and offices that hold the record." },
  { path: "/privacy", name: "Privacy policy", group: "Company and legal", schema: "WebPage", title: "Privacy Policy: How BGV Handles Personal Data", description: "What personal data BGV collects from candidates and clients, why we collect it, who sees it, how long we keep it, and how to ask us to correct or erase it." },
  { path: "/terms", name: "Terms of use", group: "Company and legal", schema: "WebPage", title: "Terms of Use for the BGV Website and Portal | BGV", description: "The terms for using the BGV website, client portal and candidate form: accounts, acceptable use, what reports mean, liability and governing law." },
  { path: "/site-map", name: "Site map", group: "Company and legal", schema: "WebPage", title: "Site Map: Every Page on the BGV Website", description: "Find any page on the BGV website: background checks, white-collar and blue-collar solutions, guides, help for candidates, and company and legal pages." },
];

export function findPage(path: string) {
  const page = pages.find((p) => p.path === path);
  if (!page) throw new Error(`No entry in lib/pages.ts for ${path}`);
  return page;
}

/** "/" is home, "/checks/identity-verification" is checks--identity-verification. */
export const pictureId = (path: string) => (path === "/" ? "home" : path.slice(1).replaceAll("/", "--"));

export function pageMetadata(path: string): Metadata {
  const { title, description, schema } = findPage(path);
  const picture = { url: `/og/${pictureId(path)}`, width: 1200, height: 630, alt: title };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { title, description, url: path, siteName: "BGV", locale: "en_IN", type: schema === "BlogPosting" ? "article" : "website", images: [picture] },
    twitter: { card: "summary_large_image", title, description, images: [picture.url] },
  };
}

export const absoluteUrl = (path: string) => (path === "/" ? siteUrl : `${siteUrl}${path}`);
