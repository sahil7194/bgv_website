import { CallToAction, PageHead, Questions, SplitSection } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import { pageMetadata } from "@/lib/pages";
import { candidateQuestions, employerQuestions } from "@/lib/questions";

export const metadata = pageMetadata("/help");

const trail = [{ name: "Help and questions" }];

export default function HelpPage() {
  return (
    <>
      <StructuredData path="/help" trail={trail} />
      <div className="wrap"><PageHead trail={trail} title="Help and questions" /></div>
      <SplitSection title="For employers" className="pb-[88px]"><Questions items={employerQuestions} /></SplitSection>
      <SplitSection tinted title="For candidates"><Questions items={candidateQuestions} /></SplitSection>
      <CallToAction title="Still have a question?" text="Tell us what you’re trying to do and we’ll help." />
    </>
  );
}
