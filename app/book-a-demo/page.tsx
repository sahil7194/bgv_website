import { FileText, ListChecks, Mail, Phone } from "lucide-react";
import { PageHead } from "@/components/page-parts";
import { StructuredData } from "@/components/structured-data";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/pages";
import { DemoForm } from "./demo-form";

export const metadata = pageMetadata("/book-a-demo");

const trail = [{ name: "Book a demo" }];

const points = [
  { icon: ListChecks, title: "A checklist for each role", text: "For office teams, field teams or both." },
  { icon: FileText, title: "A price for your volume", text: "Based on the checks and the number of people." },
  { icon: Phone, title: company.phone, text: company.officeHours },
  { icon: Mail, title: company.salesEmail, text: "Candidates, please use the help page instead." },
];

export default function BookADemoPage() {
  return (
    <div className="wrap contact-grid contact-page">
      <StructuredData path="/book-a-demo" trail={trail} />
      <PageHead trail={trail} title="See BGV with your own roles" lead="Tell us who you hire. We’ll walk you through the platform and the checks that fit.">
        <ul className="contact-points">
          {points.map(({ icon: Icon, title, text }) => (
            <li key={title}><span className="icon-tile"><Icon size={18} aria-hidden /></span><span><b>{title}</b>{text}</span></li>
          ))}
        </ul>
      </PageHead>
      <DemoForm />
    </div>
  );
}
