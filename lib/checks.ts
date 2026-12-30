import { Briefcase, FileText, GraduationCap, IdCard, MapPin, Scale, ShieldUser, UserCheck, type LucideIcon } from "lucide-react";

export type CheckKey = "identity" | "education" | "employment" | "address" | "court" | "police" | "reference" | "document";

export type Check = {
  key: CheckKey;
  slug: string;
  name: string;
  icon: LucideIcon;
  /** Who we ask. Operations should confirm this for every check. */
  asks: string;
};

export const checks: Check[] = [
  { key: "identity", slug: "identity-verification", name: "Identity", icon: IdCard, asks: "The official record for that ID." },
  { key: "education", slug: "education-verification", name: "Education", icon: GraduationCap, asks: "The college or university, online, by email, phone, post or in person." },
  { key: "employment", slug: "employment-verification", name: "Employment", icon: Briefcase, asks: "The previous employer’s HR team." },
  { key: "address", slug: "address-verification", name: "Address", icon: MapPin, asks: "We go to the address itself: a visit, a letter by post or a digital check." },
  { key: "court", slug: "court-record-check", name: "Court record", icon: Scale, asks: "Civil and criminal court records for where they live." },
  { key: "police", slug: "police-clearance", name: "Police clearance", icon: ShieldUser, asks: "The police station, SP office, commissioner’s office or Passport Seva Kendra." },
  { key: "reference", slug: "reference-check", name: "Reference", icon: UserCheck, asks: "The referee, directly." },
  { key: "document", slug: "document-verification", name: "Document", icon: FileText, asks: "The authority that issued it." },
];

export const checkByKey = Object.fromEntries(checks.map((c) => [c.key, c])) as Record<CheckKey, Check>;

export const checkPath = (key: CheckKey) => `/checks/${checkByKey[key].slug}`;

/** The theme colours of a check, from globals.css. */
export const checkColor = (key: CheckKey) => ({ color: `var(--color-${key})`, background: `var(--color-${key}-soft)` });
