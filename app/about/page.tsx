import { CallToAction, PageHead, Section, SplitSection } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import { TeamArt } from "@/components/workforce";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/about");

const trail = [{ name: "About" }];

const details = [
  ["Registered name", company.registeredName],
  ["Founded", company.founded],
  ["Office", company.registeredAddress],
  ["Led by", company.founders],
  ["Certifications", company.certifications],
];

export default function AboutPage() {
  return (
    <>
      <StructuredData path="/about" trail={trail} />
      <div className="wrap">
        <PageHead trail={trail} title="We ask the people who hold the record" lead="A résumé is one side of the story. BGV gives employers the other side, from the universities, past employers, courts and offices that can confirm it." />
        <div className="values-grid">
          <div><h2>Go to the source</h2><p>A document can be altered. So we ask whoever issued it or holds the original record.</p></div>
          <div><h2>Show both versions</h2><p>When answers differ, you see what the candidate said and what the source said.</p></div>
          <div><h2>Leave the decision to you</h2><p>We report what we found. Who you hire stays with your team.</p></div>
        </div>
      </div>
      <Section title="Built for every kind of team" text="From an analyst’s degree to a delivery partner’s address.">
        <div className="workforce-grid">
          <div className="workforce-card"><div className="workforce-art"><TeamArt team="white-collar" /></div></div>
          <div className="workforce-card is-navy"><div className="workforce-art"><TeamArt team="blue-collar" /></div></div>
        </div>
      </Section>
      <SplitSection tinted title="The company">
        <dl className="company-details">{details.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </SplitSection>
      <CallToAction />
    </>
  );
}
