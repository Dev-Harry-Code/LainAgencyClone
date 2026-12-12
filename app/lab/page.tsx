import LabStory from "@/components/lab/LabStory";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Lab | LAIN",
  description:
    "LAIN Lab — experiments, interactive studies and the making of Montreval Golf.",
};

export default function LabPage() {
  return (
    <main>
      <LabStory />
      <SiteFooter
        nextLabel="Contact"
        nextTitle={["Tell us what", "you're building."]}
        nextHref="/contact"
      />
    </main>
  );
}
