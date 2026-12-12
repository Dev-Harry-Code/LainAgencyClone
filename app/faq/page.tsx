import LegalPage from "@/components/pages/LegalPage";
import { FAQ } from "@/components/pages/content-data";
import CtaSec from "@/components/CtaSec";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "FAQ | LAIN",
  description:
    "Frequently asked questions about LAIN — services, process, timelines and how to start a project.",
};

export default function FaqPage() {
  return (
    <main>
      <LegalPage
        label="[ FAQ ]"
        title={["Frequently asked", "questions"]}
        meta="Services, process and how to start"
        items={FAQ}
      />
      <CtaSec />
      <SiteFooter
        nextLabel="Contact"
        nextTitle={["Tell us what", "you're building."]}
        nextHref="/contact"
      />
    </main>
  );
}
