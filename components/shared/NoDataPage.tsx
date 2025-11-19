import React from "react";

interface NoDataPageProps {
  title: string;
  desc: string;
}

const NoDataPage: React.FC<NoDataPageProps> = ({ title, desc }) => {
  return (
    <div className="container mx-auto">
      <div className="flex justify-center flex-col gap-2 items-center py-10">
        <div className="h-72 w-72">
          <img
            src="/assets/home/noproducts.webp"
            className="h-full w-full object-cover"
            alt="Preamble No Data image"
          />
        </div>
        <div className="font-semibold text-2xl">{title}</div>
        <p className="font-light text-base">{desc}</p>
      </div>
    </div>
  );
};

export default NoDataPage;
