import { employmentSample } from "@/components/mismatch";
import type { Sample } from "@/components/sample-record";
import type { CheckKey } from "./checks";
import { company } from "./company";

type Pair = [title: string, text: string];

export type CheckPage = {
  /** The one-line question this check answers. */
  question: string;
  collect: string;
  get: string;
  title: string;
  lead: string;
  steps: Pair[];
  sample: Sample;
  questions: Pair[];
  related: [CheckKey, CheckKey];
  guide: string;
  seo: { title: string; description: string };
};

const unreadable: Pair = ["What if a document is missing or unreadable?", "The check is marked Insufficient and we tell you what’s missing, so you can ask the candidate for it."];

export const checkPages: Record<CheckKey, CheckPage> = {
  identity: {
    question: "Is this person who they say they are?",
    collect: "ID number, name as printed, date of birth and photos of the card. Aadhaar, PAN, passport or driving licence.",
    get: "Confirmed name, date of birth and ID type. You see only the last four characters of the number.",
    title: "Identity verification",
    lead: "Is this person who they say they are? We compare the ID they give us with the official record for it.",
    steps: [
      ["The candidate picks an ID", "Aadhaar, PAN, passport or driving licence, depending on what you ask for."],
      ["They add photos", "The number, the name as printed, and photos of the front and back."],
      ["We check the record", "We compare the details with the official record for that ID."],
      ["You see the result", "Name, date of birth and ID type, with the number cut to its last four characters."],
    ],
    sample: {
      status: "discrepancy",
      remarks: "The ID is genuine. The date of birth on record is different from the one on the form.",
      columns: ["Candidate", "Record"],
      rows: [["Name", "Rohan Kulkarni", "Rohan Kulkarni"], ["Birth date", "12 May 1996", "12 March 1996"], ["ID type", "PAN", "PAN"], ["Number", "•••• 234F", "•••• 234F"]],
    },
    questions: [
      ["Which IDs can candidates use?", "Aadhaar, PAN, passport or driving licence. You choose how many IDs each lot needs."],
      ["Do we see the full ID number?", "No. Your portal and reports show only the last four characters."],
      ["What if the photo is blurred?", "The check is marked Insufficient, and it appears in your “Waiting on you” list so you can ask for a clearer one."],
    ],
    related: ["address", "document"],
    guide: "how-to-clear-an-insufficient-check",
    seo: { title: "Identity Verification for Employers in India | BGV", description: "Confirm a new hire’s identity against their Aadhaar, PAN, passport or driving licence. See what we collect, who we ask and what appears in your report." },
  },
  education: {
    question: "Did they earn that degree?",
    collect: "Course, college, university, passing year, and a copy of the degree or marksheet.",
    get: "Course, institute, passing year and enrolment number, as the institute has them.",
    title: "Education verification",
    lead: "Did they earn that degree? We ask the college or university, and show you their answer beside the candidate’s.",
    steps: [
      ["The candidate lists a qualification", "Course, college, university and passing year."],
      ["They add proof", "A copy of the degree certificate or marksheet."],
      ["We ask the institute", "Online, by email, phone, post or in person, whichever the institute answers."],
      ["You see both versions", "Matching details are cleared. Anything different is flagged, with our remarks."],
    ],
    sample: {
      status: "discrepancy",
      remarks: "The university confirmed the degree. It was awarded a year later than the candidate stated.",
      columns: ["Candidate", "University"],
      rows: [["Course", "B.Com", "B.Com"], ["Passed", "2019", "2020"], ["Mode", "Full time", "Full time"], ["Enrolment", "•••• 4417", "•••• 4417"]],
    },
    questions: [
      ["How many qualifications can you check?", "You set the number for each lot. Every candidate in it is asked for that many."],
      ["Can you check school certificates too?", "Yes. The candidate chooses the level, then gives the school or board and the passing year."],
      unreadable,
    ],
    related: ["employment", "document"],
    guide: "how-to-read-a-background-verification-report",
    seo: { title: "Education Verification for Employers in India | BGV", description: "Confirm a candidate’s degree, institute and passing year with the college or university itself. See what we collect, who we ask and what you get." },
  },
  employment: {
    question: "Did they do that job, for that long?",
    collect: "Employer, title, employee code, joining and leaving dates, and the appointment letter.",
    get: "Title, department, employment type and dates, as the employer has them.",
    title: "Employment verification",
    lead: "Did they do that job, for that long? We ask the previous employer’s HR team and show you their answer beside the candidate’s.",
    steps: [
      ["The candidate tells us", "They list each past employer with title, employee code and dates, and add their appointment letter."],
      ["They name an HR contact", "So the question goes to someone who can answer it."],
      ["We ask the employer", "We confirm title, department, employment type and dates."],
      ["You see both versions", "Matching details are cleared. Anything different is flagged, with our remarks."],
    ],
    sample: employmentSample,
    questions: [
      ["How many past jobs can you check?", "You set the number for each lot. Every candidate in it is asked for that many employers."],
      ["What if this is their first job?", "The candidate chooses “No, this is my first job” and the step is done."],
      unreadable,
      ["Do you check their current employer?", company.currentEmployerPolicy],
    ],
    related: ["education", "reference"],
    guide: "what-happens-during-an-employment-verification",
    seo: { title: "Employment Verification for Employers in India | BGV", description: "Confirm a candidate’s past job title, dates and employment type with the previous employer’s HR team. See what we collect, who we ask and what you get." },
  },
  address: {
    question: "Do they live where they say?",
    collect: "Current address, how long they’ve lived there, and proof such as an electricity bill.",
    get: "Confirmed address, length of stay and the date we verified it.",
    title: "Address verification",
    lead: "Do they live where they say? We confirm it at the address itself, by a visit, a letter or a digital check.",
    steps: [
      ["The candidate gives an address", "With a landmark, district, state and PIN code."],
      ["They add proof", "Something recent, such as an electricity bill."],
      ["We check the address", "By a visit, a letter by post or a digital check."],
      ["You see what we found", "The confirmed address, how long they’ve lived there and the date we verified it."],
    ],
    sample: {
      status: "discrepancy",
      remarks: "The candidate lives at this address. They moved in more recently than they stated.",
      columns: ["Candidate", "At the address"],
      rows: [["Address", "Kothrud, Pune", "Kothrud, Pune"], ["Since", "June 2020", "April 2023"], ["Home", "Rented", "Rented"]],
    },
    questions: [
      ["Which address do you check?", "The current address the candidate gives on the form."],
      ["What counts as proof?", "Something recent with their address on it, such as an electricity bill. Photos and PDFs both work."],
      unreadable,
    ],
    related: ["identity", "police"],
    guide: "white-collar-vs-blue-collar-background-checks",
    seo: { title: "Address Verification for Employees in India | BGV", description: "Confirm where a new hire lives by a visit, a letter or a digital check. See what we collect, how we check the address and what appears in your report." },
  },
  court: {
    question: "Is there a court case on record?",
    collect: "Name, father’s name, date of birth and address.",
    get: "Any matching civil or criminal record, with the address it was searched against.",
    title: "Court record check",
    lead: "Is there a court case on record? We search civil and criminal court records for where the candidate lives.",
    steps: [
      ["The candidate gives their details", "Name, father’s name, date of birth and address."],
      ["We search the records", "Civil and criminal court records for where they live."],
      ["We compare every match", "Names repeat, so we check a match against the other details before reporting it."],
      ["You see what we found", "Any matching record, with the address it was searched against."],
    ],
    sample: {
      status: "cleared",
      remarks: "No matching civil or criminal record for this name, father’s name and address.",
      columns: ["Searched against", "Result"],
      rows: [["Civil", "Kothrud, Pune", "No record found"], ["Criminal", "Kothrud, Pune", "No record found"]],
    },
    questions: [
      ["Is this the same as a police clearance?", "No. This check searches court records. A police clearance is an answer from the police. Many teams run both for field roles."],
      ["Why do you ask for the father’s name?", "Many people share a name. A second detail helps us tell two people apart."],
      ["Does a record mean we can’t hire them?", "That decision is yours. We report what the record says so you can weigh it with your legal team."],
    ],
    related: ["police", "identity"],
    guide: "court-record-check-vs-police-clearance",
    seo: { title: "Court Record Check for Employees in India | BGV", description: "Search civil and criminal court records for where a candidate lives. See what we collect, how we compare matches and what appears in your report." },
  },
  police: {
    question: "What do the police have on record?",
    collect: "Address, nearest police station and an ID document.",
    get: "Police station, application number and the date of the certificate.",
    title: "Police clearance",
    lead: "What do the police have on record? We ask the station or office responsible for where the candidate lives.",
    steps: [
      ["The candidate gives their details", "Address, nearest police station and an ID document."],
      ["We apply to the right office", "The police station, SP office, commissioner’s office or Passport Seva Kendra."],
      ["The police answer", "They check their own records and issue the result."],
      ["You see the outcome", "Police station, application number and the date of the certificate."],
    ],
    sample: {
      status: "cleared",
      remarks: "Certificate received from the commissioner’s office. Nothing adverse on record.",
      columns: ["Asked for", "Returned"],
      rows: [["Station", "Kothrud, Pune", "Kothrud, Pune"], ["Application", "•••• 0931", "•••• 0931"], ["Certificate", "Clearance", "Issued"]],
    },
    questions: [
      ["Which roles usually need this?", "Security guards, drivers and people who enter homes are common examples. Some clients and local rules ask for it, so check with your legal team."],
      ["Which office do you apply to?", "It depends on where the candidate lives. It can be the police station, SP office, commissioner’s office or Passport Seva Kendra."],
      unreadable,
    ],
    related: ["court", "address"],
    guide: "court-record-check-vs-police-clearance",
    seo: { title: "Police Clearance and Verification for Employees | BGV", description: "Get a police clearance for a new hire from the station or office responsible for where they live. See what we collect, who we ask and what you get." },
  },
  reference: {
    question: "What was it like to work with them?",
    collect: "People who have worked with them or taught them, and how they know each other.",
    get: "Who we spoke to, their company, and how long they’ve known the candidate.",
    title: "Reference check",
    lead: "What was it like to work with them? We speak to the people who know, and write down what they say.",
    steps: [
      ["The candidate names people", "Managers, colleagues or teachers, and how they know each other."],
      ["We contact the referee", "Directly, using the details the candidate gave."],
      ["We ask about working together", "How they know the candidate, for how long, and what they were like to work with."],
      ["You read their answer", "Who we spoke to, their company, and how long they’ve known the candidate."],
    ],
    sample: {
      status: "cleared",
      remarks: "We spoke to the referee. Their account matches what the candidate told us.",
      columns: ["Candidate", "Referee"],
      rows: [["Relation", "Manager", "Manager"], ["Known for", "Three years", "Three years"], ["Worked at", "Same company", "Same company"]],
    },
    questions: [
      ["How many referees do we need?", "You set the number for each lot."],
      ["Can a fresher give a reference?", "Yes. A teacher or a professor who knows them works well."],
      ["What if a referee doesn’t answer?", "We tell you, so you can ask the candidate for someone else."],
    ],
    related: ["employment", "education"],
    guide: "white-collar-vs-blue-collar-background-checks",
    seo: { title: "Reference Check for New Hires in India | BGV", description: "Hear from the managers, colleagues or teachers who know your candidate. See what we collect, who we speak to and what appears in your report." },
  },
  document: {
    question: "Is this document real and still valid?",
    collect: "The document, its number, issue date and expiry date.",
    get: "Issuing authority, issue date and expiry date, confirmed.",
    title: "Document verification",
    lead: "Is this document real and still valid? We ask the authority that issued it.",
    steps: [
      ["You say what you need", "A driving licence, a professional licence or another document the job depends on."],
      ["The candidate uploads it", "With its number, issue date and expiry date."],
      ["We ask the issuer", "The authority that issued it confirms the details."],
      ["You see the result", "Issuing authority, issue date and expiry date, confirmed."],
    ],
    sample: {
      status: "discrepancy",
      remarks: "The licence is genuine. The issuing office has an earlier expiry date than the candidate entered.",
      columns: ["Candidate", "Issuer"],
      rows: [["Document", "Driving licence", "Driving licence"], ["Issued", "August 2016", "August 2016"], ["Expires", "August 2036", "August 2026"]],
    },
    questions: [
      ["When do we need this check?", "When the job depends on a document, such as a driving licence for a driver or a professional licence for a nurse."],
      ["What file types can candidates upload?", "Photos and PDFs, up to 10 MB each."],
      unreadable,
    ],
    related: ["identity", "education"],
    guide: "how-to-clear-an-insufficient-check",
    seo: { title: "Document Verification for Employers in India | BGV", description: "Confirm a licence or certificate with the authority that issued it, including its expiry date. See what we collect, who we ask and what you get." },
  },
};
