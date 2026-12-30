import { company } from "./company";

type Question = [question: string, answer: string];

export const employerQuestions: Question[] = [
  ["Which checks can we run?", "Identity, education, employment, address, court record, police clearance, reference and document. You choose which ones apply to each lot."],
  ["What is a lot?", "A group of people who share the same checks, such as one team, one site or one month’s joiners."],
  ["How do we add people?", "Type them in one at a time, or upload a sheet of up to 500."],
  ["What do the statuses mean?", "Cleared means the source agrees. In progress means we’re still asking. Insufficient means something is missing. Discrepancy means the source said something different."],
  ["What format are the reports in?", "A PDF for each person, or an Excel summary with one row per person."],
  ["How long do checks take?", company.turnaround],
];

export const candidateQuestions: Question[] = [
  ["Can I stop and finish later?", "Yes. Your answers save as you go. Open the same link again and carry on from where you stopped."],
  ["My link has expired. What do I do?", "Ask the HR contact who invited you for a new one. The new link replaces the old one."],
  ["This is my first job. What do I put for employment?", "Choose “No, this is my first job” and that step is done."],
  ["Who sees my ID numbers?", "Our verification team does. Your employer’s report shows only the last four characters."],
  ["I submitted something wrong. Can I change it?", "The form closes once you submit it. Tell your HR contact what needs correcting."],
];
