import Link from "next/link";
import { checkPath, checks } from "@/lib/checks";
import { company } from "@/lib/company";
import { Logo } from "./logo";

const groups = [
  { title: "Checks", links: checks.map((c) => ({ name: c.name, href: checkPath(c.key) })) },
  {
    title: "Solutions",
    links: [
      { name: "White-collar hiring", href: "/solutions/white-collar" },
      { name: "Blue-collar hiring", href: "/solutions/blue-collar" },
      { name: "Platform", href: "/#platform" },
      { name: "Book a demo", href: "/book-a-demo" },
    ],
  },
  {
    title: "Resources",
    links: [
      { name: "Blog", href: "/blog" },
      { name: "Help and questions", href: "/help" },
      { name: "For candidates", href: "/candidates" },
      { name: "Site map", href: "/site-map" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "About", href: "/about" },
      { name: "Contact", href: "/book-a-demo" },
      { name: "Privacy policy", href: "/privacy" },
      { name: "Terms of use", href: "/terms" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div>
            <Logo />
            <p>Background verification for office and field teams across India.</p>
          </div>
          {groups.map((group) => (
            <div key={group.title}>
              <b>{group.title}</b>
              {group.links.map((link) => (
                <Link key={link.name} href={link.href}>{link.name}</Link>
              ))}
            </div>
          ))}
        </div>
        <p className="footer-legal">
          © 2026 {company.registeredName}. {company.registeredAddress}. CIN {company.cin}
        </p>
      </div>
    </footer>
  );
}
