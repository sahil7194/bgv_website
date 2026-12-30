import type { ReactNode } from "react";
import { company } from "@/lib/company";

type LegalSection = { title: string; body: ReactNode };

export const privacySections: LegalSection[] = [
  { title: "Who we are", body: <p>BGV is run by {company.registeredName}, {company.registeredAddress}. Employers ask us to verify details that candidates give them. This policy covers our website, the client portal and the candidate form.</p> },
  {
    title: "What we collect from candidates",
    body: (
      <>
        <p>We collect only what’s needed for the checks an employer has asked for. Depending on those checks, that can include:</p>
        <ul>
          <li><b>Personal details:</b> name, date of birth, gender, nationality, father’s name, mobile, email and a photo.</li>
          <li><b>Identity:</b> ID numbers and photos of cards such as Aadhaar, PAN, passport or driving licence.</li>
          <li><b>Education:</b> institutes, courses, passing years, grades, certificates and marksheets.</li>
          <li><b>Employment:</b> past employers, titles, dates, employee IDs, HR contacts, and appointment or relieving letters and payslips.</li>
          <li><b>Address:</b> where you live, how long you’ve lived there and proof of address.</li>
          <li><b>References:</b> names and contact details of people you list.</li>
        </ul>
        <p>Checks may also return information from courts, the police and other offices that hold a record about you.</p>
      </>
    ),
  },
  { title: "What we collect from clients and visitors", body: <p>From clients: names, work contact details and sign-in records. From this website: what you type into the demo form. [CONFIRM ANALYTICS OR COOKIES, IF ANY]</p> },
  { title: "Why we use it", body: <p>To carry out the checks you’ve consented to, report the results to the employer who asked for them, and answer your questions. We don’t sell personal data. [CONFIRM]</p> },
  { title: "Your consent", body: <p>The candidate form asks for your consent before you submit it. You allow the employer and its verification partner to check your details with the people and institutions you’ve listed, and to keep the results for that verification. You can withdraw consent by writing to us. We’ll tell the employer that the checks have stopped. [CONFIRM THIS PROCESS]</p> },
  {
    title: "Who sees it",
    body: (
      <ul>
        <li><b>The employer who invited you.</b> Their reports show only the last four characters of ID numbers.</li>
        <li><b>The sources we ask,</b> such as a college or past employer. They see what they need to confirm your details.</li>
        <li><b>Service providers</b> who host or support our systems: {company.serviceProviders}.</li>
        <li><b>Authorities,</b> when the law requires it.</li>
      </ul>
    ),
  },
  { title: "How long we keep it", body: <p>We keep verification data for {company.retentionPeriod} after the checks finish, then delete it unless the law requires us to keep it longer.</p> },
  { title: "How we protect it", body: <p>Candidate links are private and expire. Each client login opens only that company’s people. [DESCRIBE ENCRYPTION, ACCESS CONTROL AND BACKUPS ONCE CONFIRMED BY YOUR TECHNICAL TEAM]</p> },
  { title: "Your rights", body: <p>Under India’s Digital Personal Data Protection Act, 2023, as its provisions come into force, you can ask for a summary of your data, ask us to correct or erase it, name someone to act for you, and raise a grievance. We’ll first confirm that the request comes from you.</p> },
  { title: "Contact and complaints", body: <p>Write to our grievance officer, {company.grievanceOfficer}, at {company.privacyEmail} or {company.registeredAddress}. We reply within {company.grievanceReplyDays} days. If you’re not satisfied, you can complain to the Data Protection Board of India.</p> },
  { title: "Changes to this policy", body: <p>If we change this policy, we’ll update this page and the date at the top.</p> },
];

export const termsSections: LegalSection[] = [
  { title: "About these terms", body: <p>These terms apply when you use the website, client portal or candidate form run by {company.registeredName}. If your company has a signed agreement with us, that agreement applies first.</p> },
  { title: "Client accounts", body: <p>Keep your sign-in details private and tell us at once if you think someone else has used them. You’re responsible for what’s done through your account.</p> },
  { title: "What clients agree to", body: <ul><li>Ask only for checks that are relevant to the role.</li><li>Tell candidates about the checks before inviting them.</li><li>Use reports only for the hiring decision they were made for.</li><li>Keep reports secure, and share them only with people who need them.</li></ul> },
  { title: "What candidates agree to", body: <p>Give true details, upload only your own documents, and list contacts who have agreed to be contacted.</p> },
  { title: "What a report is", body: <p>A report shows what sources told us on the date we asked. Records can be incomplete or change later. We don’t decide whether someone should be hired.</p> },
  { title: "Fees", body: <p>Fees, taxes and payment dates are set out in your agreement or quotation.</p> },
  { title: "Acceptable use", body: <p>Don’t try to access data that isn’t yours, disrupt the service, or copy it to build another one.</p> },
  { title: "Liability", body: <p>[LIABILITY WORDING FROM YOUR LAWYER]</p> },
  { title: "Governing law", body: <p>These terms follow the laws of India. Courts in {company.jurisdictionCity} have jurisdiction.</p> },
  { title: "Contact", body: <p>Write to {company.legalEmail} or {company.registeredAddress}.</p> },
];
