import Intro from "@/components/home/Intro";
import AboutSec from "@/components/home/AboutSec";
import ReachSec from "@/components/home/ReachSec";
import ServicesHelix from "@/components/home/ServicesHelix";
import ProcessSec from "@/components/home/ProcessSec";
import WorksSec from "@/components/home/WorksSec";
import TestimonialsSec from "@/components/home/TestimonialsSec";
import SiteFooter from "@/components/SiteFooter";

export default function HomePage() {
  return (
    <main>
      <Intro />
      <AboutSec />
      <ReachSec />
      <ServicesHelix />
      <ProcessSec />
      <WorksSec />
      <TestimonialsSec />
      <SiteFooter nextLabel="About" nextTitle={["Built for", "what's next."]} nextHref="/about" />
    </main>
  );
}
