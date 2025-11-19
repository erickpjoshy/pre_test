'use client';
import SparkleButton from '@/components/shared/SparkleButton';
import ChoosePathTabMain from './ChoosePathTabMain';

export default function ChooseYourPath() {
  return (
    <section className="choose-your-path container mx-auto pt-10">
      <SparkleButton text="Learn Your Way" border={true} />
      <h2 className="text-2xl sm:text-4xl font-medium mt-6">
        Choose Your Path to Success
      </h2>
      <p className="text-sm text-[#595959] font-normal mt-2">
        Select your exam category and access tailored resources for{' '}
        <br className="hidden md:block" /> UPSC, Kerala PSC, or Civil Services
        preparation.
      </p>
      <ChoosePathTabMain />
    </section>
  );
}
