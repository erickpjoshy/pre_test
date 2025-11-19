"use client";

import { AppStoreIcon, PlayStoreIcon } from "@/public/assets/SvgIcons";

export default function DownloadPlatform() {
  return (
    <section>
      <div className="grid grid-cols-6 mt-16 h-[38rem] relative overflow-hidden">
        <div className="col-span-2 bg-primary"></div>
        <div className="col-span-4 bg-opal flex justify-center items-center flex-col">
          {/* Desktop-only content (hidden on mobile) */}
          <div className=" w-1/2 ">
            <div className="hidden md:block">
              <p className="text-4xl font-medium leading-normal">
                Start Your Preparation With <br /> Preamble Mobile App
              </p>
              <p className="text-sm font-normal">
                Download the app from Google Play & App Store
              </p>
            </div>
            {/* Icons inside the hidden div (will be hidden on mobile) */}
            <div className="gap-4 mt-6 flex opacity-0 md:opacity-100 ">
              <a
                href="https://apps.apple.com/in/app/preamble-education/id6743734389"
                target="_blank"
                className="flex items-center cursor-pointer z-20"
              >
                <AppStoreIcon />
              </a>
              <a
                href="https://play.google.com/store/apps/details?id=com.preamble.learning"
                target="_blank"
                className="flex items-center cursor-pointer z-20"
              >
                <PlayStoreIcon />
              </a>
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 transform -translate-y-1/2 w-full flex justify-center md:justify-start">
          <div className="w-[24rem] md:w-[28rem] lg:ml-40 xl:ml-60">
            <img
              src="/assets/home/mobileimg.webp"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>
      {/* Mobile-only content (hidden on desktop) */}
      <div className="md:hidden w-full flex justify-center items-center flex-col mt-14 md:mt-4 mb-4 gap-2">
        <p className="text-2xl md:text-4xl font-medium leading-normal">
          Start Your Preparation With <br /> Preamble Mobile App
        </p>
        <p className="text-sm font-normal">
          Download the app from Google Play & App Store
        </p>
        {/* Icons for mobile (always visible on mobile) */}
        <div className="flex gap-4 mt-2 sm:mt-6">
          <a
            href="https://apps.apple.com/in/app/preamble-education/id6743734389"
            target="_blank"
            className="flex items-center w-32 cursor-pointer"
          >
            <AppStoreIcon />
          </a>
          <a
            href="https://play.google.com/store/apps/details?id=com.preamble.learning"
            target="_blank"
            className="flex items-center w-32 cursor-pointer"
          >
            <PlayStoreIcon />
          </a>
        </div>
      </div>
    </section>
  );
}
