import { LegalPage } from "@/components/legal-page";
import { privacySections } from "@/content/legal";
import { pageMetadata } from "@/lib/pages";

export const metadata = pageMetadata("/privacy");

export default function PrivacyPage() {
  return <LegalPage path="/privacy" name="Privacy policy" sections={privacySections} note={<><b>Draft for your lawyer.</b> It’s written from what your apps collect today. Details in [BRACKETS] need your answer before this page goes live.</>} />;
}
