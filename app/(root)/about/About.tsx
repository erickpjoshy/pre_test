import DownloadPlatform from "../(home)/DownloadPlatform";
import OurLearners from "../(home)/testimonials/OurLearners";
import AboutHero from "./AboutHero";
import Faq from "./Faq";
import OurCoreBeliefs from "./OurCoreBeliefs";
import OurTeam from "./OurTeam";

export default function About() {
  return (
    <div>
      <AboutHero />
      <OurTeam />
      <OurCoreBeliefs />
      <OurLearners />
      <Faq />
      <DownloadPlatform />
    </div>
  );
}
