"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/free-mode";
import { useRef, useState } from "react";
import PDFCard from "@/components/shared/PDFCard";
import { usePDFList } from "@/services/api";

interface PDF {
  id: number;
  title: string;
  pdf_file: string;
  date: string;
  language_name: string;
  main_category: number;
}

interface PDFYear {
  year: number;
  pdfs: PDF[];
}

export default function PDFS() {
  const swiperRef = useRef(null);
  const { data: pdfList = [] } = usePDFList();
  const [active, setActive] = useState(0);

  // Extract unique years from the pdfList and convert them to strings
  const years: string[] = Array.from(
    new Set(pdfList.map((item: PDFYear) => item.year.toString()))
  );

  // Filter pdfs based on the selected year
  const filteredPDFs =
    pdfList.find((item: PDFYear) => item.year.toString() === years[active])
      ?.pdfs || [];

  return (
    <div className="container mx-auto mb-20">
      <p className="text-4xl font-medium mb-4">PDF’s</p>
      <BreadCrumb
        path={[
          { name: "Home", path: "/" },
          { name: "Resources", path: `/resources/` },
          { name: "PDF’s", path: `/resources/pdfs` },
        ]}
      />
      <div className="mt-8">
        <Swiper
          ref={swiperRef}
          modules={[FreeMode, Mousewheel]}
          freeMode={true}
          mousewheel={{
            forceToAxis: true,
            sensitivity: 1,
          }}
          slidesPerView="auto"
          spaceBetween={10}
          className="w-full"
        >
          {years.map((year: string, index: number) => (
            <SwiperSlide key={index} style={{ width: "auto" }}>
              <div
                className={`${
                  index === active
                    ? "bg-primary text-white"
                    : "bg-[#EFEFF2] text-black"
                } rounded-full px-6 py-3 text-xs font-normal cursor-pointer`}
                onClick={() => setActive(index)}
              >
                {year} {/* `year` is now explicitly typed as a string */}
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
      {filteredPDFs.length === 0 ? (
        <p className="text-center py-20">
          No PDFs found for the selected year.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {filteredPDFs.map((pdf: PDF) => (
            <PDFCard
              key={pdf.id}
              title={pdf.title}
              language={pdf.language_name} // Assuming 1 is English
              pdfFile={pdf.pdf_file}
            />
          ))}
        </div>
      )}
    </div>
  );
}
