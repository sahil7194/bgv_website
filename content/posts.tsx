import Link from "next/link";
import type { ReactNode } from "react";
import { Briefcase, FileText, FileWarning, Lock, MessageSquare, Scale, Users, type LucideIcon } from "lucide-react";

export const topics = ["Hiring guides", "Checks explained", "Using the platform", "Candidates", "Data and privacy"] as const;

export type Post = {
  slug: string;
  topic: (typeof topics)[number];
  title: string;
  summary: string;
  art: { icon: LucideIcon; color: string; background: string };
  /** Shown under the title. Fill in when the article goes live. */
  author: string;
  date: string;
  minutes: number;
  sections: { id: string; title: string; body: ReactNode }[];
  seo: { title: string; description: string };
};

const byline = { author: "[AUTHOR NAME]", date: "[DATE]" };

const startingList = [
  ["Identity", "Start here", "Start here"],
  ["Education", "Start here", "If the role needs a qualification"],
  ["Employment", "Start here", "For experienced hires"],
  ["Reference", "For managers", "If they have no past employer to ask"],
  ["Address", "For remote or field roles", "Start here"],
  ["Court record", "For finance and leadership", "Start here"],
  ["Police clearance", "If a client or law asks for it", "Start here"],
  ["Document", "For licensed professions", "For drivers and licensed trades"],
];

export const posts: Post[] = [
  {
    ...byline,
    slug: "white-collar-vs-blue-collar-background-checks",
    topic: "Hiring guides",
    title: "White-collar or blue-collar: which background checks does each role need?",
    summary: "A practical way to choose checks by what the job puts at risk, with a starting list for each kind of role.",
    art: { icon: Users, color: "#0065ff", background: "#dbe9ff" },
    minutes: 4,
    seo: { title: "White-Collar vs Blue-Collar Background Checks | BGV", description: "Which background checks does each role need? A simple way to choose, with a starting list for office hires and for drivers, delivery and plant staff." },
    sections: [
      {
        id: "risk",
        title: "Start with what the role puts at risk",
        body: (
          <>
            <p>The right list of checks depends less on seniority and more on what could go wrong. Ask three questions about the role.</p>
            <ul>
              <li><b>What did you hire them on the strength of?</b> If it was a degree or a past title, confirm it.</li>
              <li><b>Where will they be?</b> If they enter homes, drive vehicles or work alone, confirm who they are and where they live.</li>
              <li><b>What will they handle?</b> Money, stock and personal data all raise the cost of a wrong hire.</li>
            </ul>
          </>
        ),
      },
      {
        id: "white-collar",
        title: "Checks for white-collar roles",
        body: (
          <>
            <p>Office hires are usually chosen on a résumé, so the useful checks are the ones that test it. Start with identity, then confirm <Link href="/checks/education-verification">education</Link> with the institute and <Link href="/checks/employment-verification">past employment</Link> with the employer’s HR team. Add references for managers and for roles where judgement matters.</p>
            <p>Freshers are simpler. With no past employer to ask, identity and education cover most of what they told you.</p>
          </>
        ),
      },
      {
        id: "blue-collar",
        title: "Checks for blue-collar roles",
        body: (
          <>
            <p>For drivers, delivery partners, guards and plant staff, the question is less about a résumé and more about the person. Identity and <Link href="/checks/address-verification">address</Link> come first. A court record check and a police clearance answer whether anything is on record.</p>
            <p>If the job depends on a licence, such as a driving licence, add a document check to confirm that it’s real and still valid.</p>
          </>
        ),
      },
      {
        id: "starting-list",
        title: "A starting list for each",
        body: (
          <>
            <div className="table-scroll" role="region" aria-label="Starting list of checks" tabIndex={0}>
              <table>
                <thead><tr><th scope="col">Check</th><th scope="col">White-collar</th><th scope="col">Blue-collar</th></tr></thead>
                <tbody>{startingList.map(([check, white, blue]) => <tr key={check}><td>{check}</td><td>{white}</td><td>{blue}</td></tr>)}</tbody>
              </table>
            </div>
            <p>Treat this as a first draft. Your industry, your clients or local rules may ask for more, so check with your legal team.</p>
          </>
        ),
      },
      {
        id: "both",
        title: "If you hire both",
        body: (
          <>
            <p>Don’t run every check on everyone. It asks people for documents you don’t need and gives you more to follow up. Make one group for each kind of role, set its checks once, and add people to the right group.</p>
            <p>In BGV these groups are called lots. Each has its own checks and its own progress, so an office batch and a warehouse batch never get mixed up. See how it works for <Link href="/solutions/white-collar">office teams</Link> and <Link href="/solutions/blue-collar">field teams</Link>.</p>
          </>
        ),
      },
      {
        id: "tell-people",
        title: "Tell people before you start",
        body: <p>Whatever the role, tell candidates what you’ll check and why, and get their consent first. People answer faster when the request doesn’t come as a surprise. Our <Link href="/candidates">page for candidates</Link> is a useful link to include.</p>,
      },
    ],
  },
  {
    ...byline,
    slug: "what-happens-during-an-employment-verification",
    topic: "Checks explained",
    title: "What happens during an employment verification",
    summary: "What we ask a past employer, what they can confirm, and what can hold up an answer.",
    art: { icon: Briefcase, color: "#00875a", background: "#d8f5e6" },
    minutes: 3,
    seo: { title: "What Happens in an Employment Verification? | BGV", description: "How a past job gets confirmed: what the candidate gives, what the previous employer’s HR team is asked, what can cause a delay, and how to avoid it." },
    sections: [
      { id: "candidate", title: "What the candidate gives", body: <p>For each past job, the candidate enters the company, job title, employee code, and joining and leaving dates. They add an appointment letter or a similar document, and name someone in HR who can answer for the company.</p> },
      {
        id: "employer",
        title: "What the employer is asked",
        body: (
          <>
            <p>We go to the previous employer’s HR team and ask them to confirm four things:</p>
            <ul><li>The job title and department.</li><li>The joining and leaving dates.</li><li>The type of employment, such as full time or contract.</li><li>That the person worked there at all.</li></ul>
            <p>Some companies answer more than this, and some have a policy of answering less. We report what they told us and nothing beyond it.</p>
          </>
        ),
      },
      {
        id: "delays",
        title: "What can hold up an answer",
        body: (
          <>
            <ul><li><b>A missing employee code.</b> Large employers often search by code, not by name.</li><li><b>A contact who has left.</b> A shared HR address works better than one person’s.</li><li><b>A company that has closed or changed its name.</b> Ask the candidate for payslips or a relieving letter as well.</li></ul>
            <p>A minute spent on these while the candidate fills in the form can save days later.</p>
          </>
        ),
      },
      { id: "differences", title: "When the answers differ", body: <p>A different title is not always a false claim. Companies rename roles, and people describe their work in plain words. That is why the <Link href="/checks/employment-verification">employment check</Link> shows both versions side by side with our remarks. Ask the candidate about the difference before you decide.</p> },
    ],
  },
  {
    ...byline,
    slug: "court-record-check-vs-police-clearance",
    topic: "Checks explained",
    title: "Court record check or police clearance: what’s the difference?",
    summary: "Two checks that sound alike, answer different questions and go to different places.",
    art: { icon: Scale, color: "#344563", background: "#e4e8f0" },
    minutes: 3,
    seo: { title: "Court Record Check vs Police Clearance | BGV", description: "A court record check searches court cases. A police clearance is an answer from the police. See what each one tells you and when to run both." },
    sections: [
      { id: "court", title: "What a court record check tells you", body: <p>A <Link href="/checks/court-record-check">court record check</Link> searches civil and criminal court records for the place where someone lives. It can show cases that have reached a court. Because names repeat, a match has to be compared with other details, such as the father’s name and address, before it means anything.</p> },
      { id: "police", title: "What a police clearance tells you", body: <p>A <Link href="/checks/police-clearance">police clearance</Link> comes from the police themselves. The request goes to the station or office responsible for where the person lives, or through a Passport Seva Kendra. The answer covers what the police have on their own records.</p> },
      {
        id: "compare",
        title: "Side by side",
        body: (
          <div className="table-scroll" role="region" aria-label="Court record check and police clearance compared" tabIndex={0}>
            <table>
              <thead><tr><th scope="col"><span className="sr-only">Detail</span></th><th scope="col">Court record check</th><th scope="col">Police clearance</th></tr></thead>
              <tbody>
                <tr><th scope="row">Who answers</th><td>Court records</td><td>The police</td></tr>
                <tr><th scope="row">What it covers</th><td>Civil and criminal cases in court</td><td>What the police have on record</td></tr>
                <tr><th scope="row">What you get</th><td>Any matching record and the address searched</td><td>Station, application number and certificate date</td></tr>
              </tbody>
            </table>
          </div>
        ),
      },
      { id: "which", title: "Which one do you need?", body: <><p>For many office roles, neither is routine. For finance and leadership roles, a court record check is a sensible addition. For drivers, guards and people who enter homes, many teams run both, because each can show something the other can’t.</p><p>Some clients and local rules name the check they want. Read the wording closely, and ask your legal team if it isn’t clear.</p></> },
      { id: "result", title: "If something comes back", body: <p>A record is a reason to ask a question, not an automatic no. Look at what it is, how old it is and whether it has anything to do with the job. Give the person a chance to explain, and write down how you decided.</p> },
    ],
  },
  {
    ...byline,
    slug: "how-to-read-a-background-verification-report",
    topic: "Using the platform",
    title: "How to read a background verification report",
    summary: "Cleared, Insufficient, Discrepancy: what each status means and what to do next.",
    art: { icon: FileText, color: "#a3246d", background: "#ffe3f2" },
    minutes: 3,
    seo: { title: "How to Read a Background Verification Report | BGV", description: "What Cleared, In progress, Insufficient and Discrepancy mean in a background verification report, and what your hiring team should do about each one." },
    sections: [
      { id: "overall", title: "Start with the overall status", body: <p>Each person has one overall status, and each check has its own. If the overall status isn’t Cleared, look down the list for the check that’s holding it up.</p> },
      {
        id: "statuses",
        title: "What each status means",
        body: <ul><li><b>Cleared.</b> The source agrees with the candidate. There’s nothing to do.</li><li><b>In progress.</b> We’ve asked and are waiting for an answer.</li><li><b>Insufficient.</b> Something is missing or can’t be read. This one needs you or the candidate.</li><li><b>Discrepancy.</b> The source said something different. Read the remarks before you act.</li></ul>,
      },
      { id: "remarks", title: "Read the remarks, not just the colour", body: <p>Two discrepancies can mean very different things. A leaving date that’s a week out is a small thing. A degree the university has no record of is not. The remarks say what we asked, what came back and where the two differ.</p> },
      { id: "ask", title: "Ask before you decide", body: <p>Show the candidate the difference and let them explain. They may have a letter that settles it. Keep a note of what they said with the report.</p> },
      { id: "file", title: "Filing it", body: <p>Download a PDF for one person, or an Excel summary with one row for each person in a lot. Reports contain personal data, so keep them somewhere only the right people can open. Our <Link href="/checks">list of checks</Link> shows what each part of the report covers.</p> },
    ],
  },
  {
    ...byline,
    slug: "what-to-tell-candidates-before-checks-begin",
    topic: "Candidates",
    title: "What to tell candidates before their checks begin",
    summary: "A short message that explains what you’ll ask for, why, and who will see it.",
    art: { icon: MessageSquare, color: "#8a4b00", background: "#fff0d6" },
    minutes: 2,
    seo: { title: "What to Tell Candidates About Background Checks | BGV", description: "A short message you can send before background checks begin, covering what you’ll ask for, why you need it, who sees it and what happens next." },
    sections: [
      { id: "why", title: "Why a message helps", body: <p>A link asking for an Aadhaar number looks like a scam when nobody has mentioned it. One message from a person they already know at your company fixes that, and people finish the form sooner.</p> },
      { id: "say", title: "What to say", body: <ul><li>Which checks you’ll run, and why the role needs them.</li><li>Who will contact them, and that a link is coming.</li><li>Which documents to keep ready.</li><li>Who will see their details.</li><li>Who to call if they get stuck.</li></ul> },
      {
        id: "message",
        title: "A message you can use",
        body: (
          <>
            <p>Change the parts in square brackets.</p>
            <blockquote>
              <p>Hi [name], congratulations again on your offer. Before you join, we confirm a few details for everyone in this role: [checks]. Our verification partner, BGV, will send you a private link.</p>
              <p>Please keep your [documents] ready. The form takes a few minutes and saves as you go. Nothing is checked until you agree and submit it. If you have any questions, call me on [number].</p>
            </blockquote>
          </>
        ),
      },
      { id: "link", title: "Send them this page too", body: <p>Our <Link href="/candidates">page for candidates</Link> lists the documents to keep handy and answers the questions people ask most. It works well as a second link in the same message.</p> },
    ],
  },
  {
    ...byline,
    slug: "dpdp-rules-for-employers-who-run-checks",
    topic: "Data and privacy",
    title: "What the DPDP Rules mean for employers who run checks",
    summary: "Notice, consent and candidate rights, and the dates to plan around.",
    art: { icon: Lock, color: "#5243aa", background: "#ebe6ff" },
    minutes: 4,
    seo: { title: "DPDP Rules for Employers Who Run Checks | BGV", description: "What India’s Digital Personal Data Protection Rules, 2025 mean for background checks: notice, consent, candidate rights and the dates to plan around." },
    sections: [
      {
        id: "dates",
        title: "The dates",
        body: (
          <>
            <p>India’s Digital Personal Data Protection Rules, 2025 were <a href="https://pib.gov.in/PressReleasePage.aspx?PRID=2190655">notified in November 2025</a>. They arrive in stages. The parts most employers will feel, on notice, consent, security and people’s rights, take effect 18 months after publication, which is <a href="https://www.barandbench.com/law-firms/view-point/meity-notifies-final-digital-personal-data-protection-rules-2025">around May 2027</a>.</p>
            <p>This article is a plain summary, not legal advice. Ask your lawyer how the rules apply to you.</p>
          </>
        ),
      },
      { id: "notice", title: "Tell people clearly", body: <p>Before you collect someone’s details, tell them what you’ll collect and what it’s for, in words they can follow. For checks, that means naming the checks. “We may verify your background” says very little. “We’ll confirm your degree with your university” is clear.</p> },
      { id: "consent", title: "Ask, and keep a record", body: <p>Where you rely on consent, it has to be a clear yes to a specific purpose, and people must be able to take it back. In BGV’s form, candidates tick a box before they submit, and nothing is checked until they do.</p> },
      { id: "less", title: "Collect less", body: <p>Every document you ask for is one you must protect. Choose <Link href="/checks">checks</Link> by role, and skip the ones the job doesn’t need. Decide how long you’ll keep reports, and delete them when that time is up.</p> },
      { id: "rights", title: "Be ready for requests", body: <p>People will be able to ask for a summary of their data, ask you to correct or erase it, and raise a complaint. Decide now who in your team will answer, and where the data sits.</p> },
      { id: "list", title: "A short list to start with", body: <ul><li>List the personal data you collect for hiring and where it’s kept.</li><li>Rewrite your notice in plain words.</li><li>Set a time limit for keeping reports.</li><li>Name a person who handles requests and complaints.</li><li>Check your agreements with everyone who handles the data for you.</li></ul> },
    ],
  },
  {
    ...byline,
    slug: "how-to-clear-an-insufficient-check",
    topic: "Using the platform",
    title: "How to clear an “Insufficient” check",
    summary: "The usual causes, from blurred photos to missing pages, and how to fix them.",
    art: { icon: FileWarning, color: "#b45f00", background: "#ffefd1" },
    minutes: 2,
    seo: { title: "How to Clear an Insufficient Background Check | BGV", description: "Why a background check gets marked Insufficient, from blurred photos to missing pages, how to fix each cause, and how to stop it happening again." },
    sections: [
      { id: "meaning", title: "What it means", body: <p>Insufficient isn’t a bad result. It means we can’t start or finish the check with what we have. The check waits until someone sends what’s missing.</p> },
      {
        id: "causes",
        title: "The usual causes",
        body: <ul><li><b>A blurred or cropped photo.</b> All four corners and every number should be readable.</li><li><b>One side of a card.</b> Some IDs carry the address on the back.</li><li><b>The wrong document.</b> An offer letter doesn’t show a leaving date. A relieving letter does.</li><li><b>A name that doesn’t match.</b> If it changed, ask for a document that shows both.</li></ul>,
      },
      { id: "fix", title: "How to fix it", body: <p>Open “Waiting on you” in the portal. It lists everyone who needs something, with the reason. Tell the candidate exactly what to send. “Please send the back of your Aadhaar card” works better than “Please resubmit your documents”.</p> },
      { id: "prevent", title: "How to avoid it next time", body: <p>Send candidates our <Link href="/candidates">list of what to keep handy</Link> before their link arrives. For <Link href="/solutions/blue-collar">large field batches</Link>, ask a supervisor to help people take photos in good light on the first day.</p> },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((post) => post.slug === slug);
