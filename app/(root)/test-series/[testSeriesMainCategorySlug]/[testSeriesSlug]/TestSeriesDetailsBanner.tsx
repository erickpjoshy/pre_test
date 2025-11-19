import { PiClockClockwise } from "react-icons/pi";

interface TestSeriesDetailsBannerProps {
  name?: string;
  description?: string;
  bannerImage?: string;
  image?: string;
  updatedAt?: string;
}

export default function TestSeriesDetailsBanner({
  name,
  description,
  bannerImage,
  image,
  updatedAt,
}: TestSeriesDetailsBannerProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-4 pt-10 pb-10 sm:pb-20">
      <div className="md:col-span-2 flex flex-col items-start gap-2">
        <div className="w-24 h-24 rounded-2xl overflow-hidden">
          <img src={image} alt="" className="w-full h-full object-contain" />
        </div>
        <p className="text-4xl font-semibold mt-4">{name}</p>
        <div className="flex items-center gap-2 text-gray-400">
          <PiClockClockwise />
          <p className="text-sm">Last Updated on {updatedAt}</p>
        </div>
        <p className="text-sm text-gray-500 mt-1 max-w-4xl leading-6">
          {description}
        </p>
      </div>
      <div className="md:col-span-1 flex justify-center md:justify-end">
        <div className="w-72 h-72 rounded-2xl overflow-hidden">
          <img src={bannerImage} alt="" className="w-full h-full" />
        </div>
      </div>
    </div>
  );
}
