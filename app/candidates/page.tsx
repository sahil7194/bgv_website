import { CandidatePhone } from "@/components/candidate-phone";
import { CheckTile } from "@/components/iso-tile";
import { Banner, Questions, Section, SplitSection, Steps } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import type { CheckKey } from "@/lib/checks";
import { pageMetadata } from "@/lib/pages";
import { candidateQuestions } from "@/lib/questions";

export const metadata = pageMetadata("/candidates");

const trail = [{ name: "For candidates" }];

const handy: [CheckKey, string, string][] = [
  ["identity", "ID card", "Aadhaar, PAN, passport or driving licence. The form tells you which."],
  ["address", "Proof of address", "Something recent, such as an electricity bill."],
  ["education", "Degree or marksheet", "For each qualification you list."],
  ["employment", "Letters from past jobs", "Your appointment letter, and an HR contact for each employer."],
  ["reference", "People who can vouch for you", "Their name, company and contact details. Let them know we’ll be in touch."],
  ["document", "A photo of yourself", "Passport size, taken against a plain background."],
];

export default function CandidatesPage() {
  return (
    <>
      <StructuredData path="/candidates" trail={trail} />
      <Banner trail={trail} demo={false} title="Got a link from us? Here’s what to expect" lead="Your new employer asked us to confirm a few details. You fill in one form, on your phone or a computer, and we do the rest." artClass="-mb-[52px] w-full max-w-[330px] self-end justify-self-center max-[860px]:-mb-[26px]">
        <CandidatePhone />
      </Banner>
      <Section title="Keep these handy" text="The form asks only for the checks your employer chose. Photos and PDFs both work, up to 10 MB each.">
        <div className="role-grid">
          {handy.map(([check, title, text]) => (
            <div key={title}><div className="mb-3.5 -ml-2.5 w-[104px]"><CheckTile check={check} tinted /></div><h3>{title}</h3><p>{text}</p></div>
          ))}
        </div>
      </Section>
      <Section tinted title="What happens next">
        <Steps items={[["You fill in the form", "One short step at a time. It saves as you go."], ["You give consent", "Nothing is checked until you tick the box and submit."], ["We ask the source", "Your college, past employers and others you listed."], ["Your employer gets the report", "They’ll contact you about what comes next."]]} />
      </Section>
      <SplitSection title="Questions candidates ask"><Questions items={candidateQuestions} /></SplitSection>
    </>
  );
}
