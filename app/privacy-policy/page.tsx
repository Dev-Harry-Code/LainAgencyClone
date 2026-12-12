import LegalPage from "@/components/pages/LegalPage";
import { PRIVACY } from "@/components/pages/content-data";
import CtaSec from "@/components/CtaSec";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Privacy & Cookie Policy | LAIN",
  description:
    "LAIN privacy and cookie policy — what we collect, how we use it, and your rights.",
};

export default function PrivacyPage() {
  return (
    <main>
      <LegalPage
        label="[ Legal ]"
        title={["Privacy &", "Cookie Policy"]}
        meta="Last updated 1 October 2026"
        items={PRIVACY}
      />
      <CtaSec />
      <SiteFooter
        nextLabel="About"
        nextTitle={["Built for", "what's next."]}
        nextHref="/about"
      />
    </main>
  );
}
