import Hero from './Hero';
import DiscoverLearning from './DiscoverLearning';
import ChooseYourPath from './chooseYourPath/ChooseYourPath';
import SubBanner from './SubBanner';
import DownloadPlatform from './DownloadPlatform';
import CourseSliderContainer from './courseSlider/CourseSliderContainer';
import ProductSliderContainer from './productSlider/ProductSliderContainer';
import OurLearners from './testimonials/OurLearners';
import NewHero from './NewHero';

export default function Home() {
  return (
    <div>
      {/* <Hero /> */}
      <NewHero />
      <DiscoverLearning />
      <ChooseYourPath />
      <SubBanner />
      <CourseSliderContainer />
      <ProductSliderContainer />
      <OurLearners />
      <DownloadPlatform />
    </div>
  );
}
