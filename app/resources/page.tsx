import ResourcesIndex from "@/components/pages/ResourcesIndex";
import CtaSec from "@/components/CtaSec";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Resources | LAIN",
  description:
    "Practical guides on website design, branding, app design, social media and graphic design from LAIN.",
};

export default function ResourcesPage() {
  return (
    <main>
      <ResourcesIndex />
      <CtaSec />
      <SiteFooter
        nextLabel="Contact"
        nextTitle={["Tell us what", "you're building."]}
        nextHref="/contact"
      />
    </main>
  );
}
