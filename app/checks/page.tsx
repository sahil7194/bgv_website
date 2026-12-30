import { CheckCard } from "@/components/check-card";
import { CallToAction, PageHead, Section } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import { WorkforceCards } from "@/components/workforce";
import { checks } from "@/lib/checks";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/checks");

const trail = [{ name: "Checks" }];

export default function ChecksPage() {
  return (
    <>
      <StructuredData path="/checks" trail={trail} />
      <div className="wrap">
        <PageHead trail={trail} title="Eight background checks, answered by the source" lead="Choose one or all eight. For each, here is what we collect from the candidate, who we ask, and what lands in your report." />
        <div className="check-list">{checks.map(({ key }) => <CheckCard key={key} check={key} />)}</div>
      </div>
      <Section tinted title="Not sure which ones you need?" text="Start from the kind of role. You can change the list for any lot."><WorkforceCards /></Section>
      <CallToAction />
    </>
  );
}
