import { LegalPage } from "@/components/legal-page";
import { termsSections } from "@/content/legal";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/terms");

export default function TermsPage() {
  return <LegalPage path="/terms" name="Terms of use" sections={termsSections} note={<><b>Draft for your lawyer.</b> Your signed client agreements should stay in charge where they differ from this page.</>} />;
}
