"use client";
import { useTermsAndPolicy } from "@/services/api";

const MapLocation = () => {
  const { data } = useTermsAndPolicy();
  const mapData = data?.map;

  // Function to extract the src URL from an iframe HTML string
  const getMapEmbedUrl = (iframeHtml: string) => {
    try {
      // Use regex to extract the src attribute value
      const srcMatch = iframeHtml.match(/src="([^"]+)"/);
      if (srcMatch && srcMatch[1]) {
        return srcMatch[1];
      }
      return null;
    } catch (e) {
      console.error("Error parsing map iframe HTML", e);
      return null;
    }
  };

  const embedUrl = mapData ? getMapEmbedUrl(mapData) : null;

  if (!embedUrl) {
    return null;
  }

  return (
    <div className="container mx-auto md:mt-20 md:mb-20 !pb-10 md:pb-14 border-b border-gray-200">
      <div className="w-full h-[22rem] md:h-[30rem] rounded-xl overflow-hidden">
        <iframe
          src={embedUrl}
          className="w-full h-full border-0 filter grayscale"
          allowFullScreen={true}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Location Map"
        />
      </div>
    </div>
  );
};

export default MapLocation;
