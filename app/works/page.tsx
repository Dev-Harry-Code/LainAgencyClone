import WorksIndex from "@/components/works/WorksIndex";
import CtaSec from "@/components/CtaSec";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Works | LAIN",
  description:
    "Selected works by LAIN. Websites, brand identities, apps, social media and graphic design, each one built to set its owner apart.",
};

export default function WorksPage() {
  return (
    <main>
      <WorksIndex />
      <CtaSec />
      <SiteFooter
        nextLabel="Contact"
        nextTitle={["Tell us what", "you're building."]}
        nextHref="/contact"
      />
    </main>
  );
}
