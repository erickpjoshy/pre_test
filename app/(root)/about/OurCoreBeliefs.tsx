import React from "react";
import {
  OurMissionIcon,
  OurValuesIcon,
  OurVisionIcon,
} from "@/public/assets/SvgIcons";
import SparkleButton from "@/components/shared/SparkleButton";

// Define the type for a single belief
type Belief = {
  id: number;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>; // Type for the icon component
};

// Define the props for the CoreBeliefsCard component
type CoreBeliefsCardProps = {
  belief: Belief;
};

// Define the beliefs array with proper typing
const beliefs: Belief[] = [
  {
    id: 1,
    title: "Our Mission",
    description:
      "Our mission is to empower learners worldwide by delivering accessible, high-quality education, innovative resources, and personalized learning experiences that inspire growth, skill development, and lifelong success.",
    icon: OurMissionIcon, // Directly assign the icon component
  },
  {
    id: 2,
    title: "Our Vision",
    description:
      "We envision becoming a global leader in cutting-edge learning solutions, shaping a brighter and more informed future by transforming the way knowledge is shared and acquired across diverse communities.",
    icon: OurVisionIcon, // Directly assign the icon component
  },
  {
    id: 3,
    title: "Our Values",
    description:
      "We are committed to upholding integrity, driving innovation, and fostering inclusivity, while cultivating a supportive and inspiring environment that promotes excellence, collaboration, and lifelong learning for all.",
    icon: OurValuesIcon, // Directly assign the icon component
  },
];

// CoreBeliefsCard component with TypeScript props
const CoreBeliefsCard: React.FC<CoreBeliefsCardProps> = ({ belief }) => {
  const IconComponent = belief.icon;

  return (
    <div className="flex flex-col items-left max-w-md p-6 bg-white rounded-2xl shadow-[0px_0px_31px_-4px_rgba(0,_0,_0,_0.05)] drop-shadow-sm">
      <div className="flex items-center justify-center w-14 h-14 p-2 bg-opal_20 rounded-full">
        <IconComponent />
      </div>
      <p className="mt-4 md:mt-8 text-xl font-semibold text-gray-800">
        {belief.title}
      </p>
      <p className="mt-2 text-sm text-gray-600 text-left">
        {belief.description}
      </p>
    </div>
  );
};

// Main component with TypeScript
const OurCoreBeliefs: React.FC = () => {
  return (
    <section className="container mx-auto pt-10 md:pt-20">
      <div className="flex items-center flex-col">
        <SparkleButton text="Guiding Principles" border={true} />
        <p className="text-2xl md:text-4xl font-medium mt-6">
          Our Core Beliefs
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8 md:mt-12">
        {beliefs.map((belief) => (
          <CoreBeliefsCard key={belief.id} belief={belief} />
        ))}
      </div>
    </section>
  );
};

export default OurCoreBeliefs;
