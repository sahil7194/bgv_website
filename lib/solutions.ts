import type { CheckKey } from "./checks";

export type SolutionKey = "white-collar" | "blue-collar";

type Pair = [title: string, text: string];

export type Solution = {
  name: string;
  summary: string;
  linkText: string;
  heading: string;
  lead: string;
  art: { src: string; width: number; height: number; alt: string };
  checks: { key: CheckKey; why: string }[];
  roles: Pair[];
  steps: Pair[];
  questions: Pair[];
};

export const solutions: Record<SolutionKey, Solution> = {
  "white-collar": {
    name: "White-collar hiring",
    summary: "Confirm degrees, job titles and dates for office, IT, finance and management roles.",
    linkText: "Checks for office teams",
    heading: "Background checks for white-collar hires",
    lead: "A résumé makes claims about degrees, titles and dates. We take them to the university and the past employer.",
    art: { src: "/illustrations/office-team.svg", width: 660, height: 625, alt: "An office with identity, education and employment checks" },
    checks: [
      { key: "identity", why: "Confirms the name and date of birth behind the application." },
      { key: "education", why: "Confirms the course, institute and passing year with the institute." },
      { key: "employment", why: "Confirms title, dates and employment type with past HR teams." },
      { key: "reference", why: "Speaks to people who worked with them or taught them." },
    ],
    roles: [
      ["Technology", "Engineers, analysts and product teams."],
      ["Finance and accounts", "Roles that handle money or financial records."],
      ["Sales and customer support", "People who represent you to customers."],
      ["Managers and leaders", "Where past titles and references carry the most weight."],
      ["Healthcare and teaching staff", "Where the qualification itself is the job. Add a document check for licences."],
      ["Freshers", "Education and identity, with no past employer to ask."],
    ],
    steps: [
      ["Create a lot", "One for each team or batch, with its own checks."],
      ["Invite candidates", "Each person gets a private link to one form."],
      ["We go to the source", "Universities, past employers and referees."],
      ["Download the report", "A PDF for each person, or an Excel summary."],
    ],
    questions: [
      ["Can we use different checks for senior roles?", "Yes. Put them in their own lot and set the checks and counts you want, such as three past employers instead of one."],
      ["Do freshers need an employment check?", "No. They can tell us it’s their first job, or you can leave the check out of that lot."],
      ["Who fills in the details?", "The candidate does, through their private link. Your team can also add people directly."],
    ],
  },
  "blue-collar": {
    name: "Blue-collar hiring",
    summary: "Confirm who they are, where they live and what’s on record for drivers, delivery, warehouse and plant staff.",
    linkText: "Checks for field teams",
    heading: "Background checks for blue-collar workforces",
    lead: "When people enter homes, drive vehicles or handle stock, you need to know who they are and where they live. Check them in batches, not one by one.",
    art: { src: "/illustrations/field-team.svg", width: 700, height: 548, alt: "A warehouse and delivery van with identity, address and police checks" },
    checks: [
      { key: "identity", why: "Confirms the person against their Aadhaar, PAN, passport or driving licence." },
      { key: "address", why: "Confirms where they live by a visit, a letter or a digital check." },
      { key: "court", why: "Searches civil and criminal court records for where they live." },
      { key: "police", why: "Gets the answer from the police station or the relevant office." },
    ],
    roles: [
      ["Drivers", "Identity and address, plus a document check for the driving licence."],
      ["Delivery partners", "People who go to your customers’ doors."],
      ["Warehouse staff", "Teams who handle stock and dispatch."],
      ["Factory and plant workers", "Large batches joining at the same site."],
      ["Security guards", "Where court and police records matter most."],
      ["Facility and housekeeping staff", "People with access to offices and homes."],
    ],
    steps: [
      ["Upload one sheet", "Up to 500 people at a time."],
      ["Send links to their phones", "One short step at a time, with photos taken on the spot."],
      ["We verify", "At the address, with the courts and with the police."],
      ["See who’s ready", "Filter by status, and follow up only where something is missing."],
    ],
    questions: [
      ["Do workers need a computer or an app?", "No. The form opens from a link in their phone’s browser. They can stop and come back to it."],
      ["Can we check different sites separately?", "Yes. Make a lot for each site or batch. Each has its own checks and progress."],
      ["What if someone’s photo is blurred?", "The check is marked Insufficient and appears in your “Waiting on you” list, so you can ask for a clearer one."],
    ],
  },
};
