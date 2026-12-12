import BriefSec from "@/components/contact/BriefSec";
import ChannelsSec from "@/components/contact/ChannelsSec";
import CtaSec from "@/components/CtaSec";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "Contact | LAIN",
  description:
    "Start a project with LAIN — tell us what you're building, or reach the studio directly.",
};

export default function ContactPage() {
  return (
    <main>
      <div className="ct cx-stack">
        <BriefSec />
        <ChannelsSec />
      </div>
      <CtaSec />
      <SiteFooter
        nextLabel="Home"
        nextTitle={["We design brands", "out of the ordinary."]}
        nextHref="/"
      />
    </main>
  );
}
