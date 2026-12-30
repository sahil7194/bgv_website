/**
 * Everything about the company that appears on the site, in one place.
 * Replace each [BRACKET] with the real detail. It updates every page.
 */
export const company = {
  brand: "BGV",
  registeredName: "[REGISTERED COMPANY NAME]",
  registeredAddress: "[REGISTERED ADDRESS]",
  cin: "[CIN NUMBER]",
  founded: "[YEAR]",
  founders: "[FOUNDER NAMES AND ROLES]",
  certifications: "[ONLY IF YOU HOLD THEM]",
  phone: "[PHONE NUMBER]",
  officeHours: "[OFFICE HOURS]",
  salesEmail: "[SALES EMAIL]",
  privacyEmail: "[PRIVACY EMAIL]",
  legalEmail: "[LEGAL EMAIL]",
  grievanceOfficer: "[NAME]",
  grievanceReplyDays: "[NUMBER]",
  retentionPeriod: "[RETENTION PERIOD]",
  serviceProviders: "[LIST PROVIDERS AND LOCATIONS]",
  jurisdictionCity: "[CITY]",
  policyUpdated: "[DATE]",
  turnaround: "[ADD YOUR USUAL TURNAROUND FOR EACH CHECK]",
  currentEmployerPolicy: "[CONFIRM YOUR POLICY ON CONTACTING A CURRENT EMPLOYER]",
} as const;

/** The public address. Until it is set, search engines are told to stay out. */
export const isLive = Boolean(process.env.NEXT_PUBLIC_SITE_URL);
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** The client portal. The Sign in link appears once this is set. */
export const signInUrl = process.env.NEXT_PUBLIC_SIGN_IN_URL;
