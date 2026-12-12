import AboutHero from "@/components/about/AboutHero";
import StudioSec from "@/components/about/StudioSec";
import ServicesIndex from "@/components/about/ServicesIndex";
import WallTestimonials from "@/components/about/WallTestimonials";
import CtaSec from "@/components/CtaSec";
import SiteFooter from "@/components/SiteFooter";

export const metadata = {
  title: "About | LAIN",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />
      <StudioSec />
      <ServicesIndex />
      <WallTestimonials />
      <CtaSec />
      <SiteFooter
        nextLabel="Works"
        nextTitle={["Selected", "works."]}
        nextHref="/works"
      />
    </main>
  );
}
