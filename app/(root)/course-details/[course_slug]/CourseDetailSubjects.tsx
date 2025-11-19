import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { IoTimeOutline } from "react-icons/io5";
import { ChapterDownloadIcon, PDFIcon } from "@/public/assets/SvgIcons";
import CourseVideoDialog from "@/components/shared/CourseVideoDialog";
import { useState } from "react";
import { FaPlay } from "react-icons/fa";
import { FaLock } from "react-icons/fa6";
import { Modal } from "antd";
interface Chapter {
  title: string;
  video?: Array<{
    image: string;
    material_name: string;
    source: string;
    thumbnail: string;
    type: string;
    type_of_material: string;
  }>;
  docs?: Array<{
    material_name: string;
    id: string;
    source: string;
    type_of_material: string;
  }>;
}

interface CourseMaterial {
  subject: string;
  chapters: Chapter[];
}

interface CourseDetailSubjectsProps {
  courseMaterialDetails: CourseMaterial[];
  onDownload?: (id: string, url: string) => void;
}

export default function CourseDetailSubjects({
  courseMaterialDetails,
}: // onDownload = (id, url) => {
//   console.log('Default download handler');
//   // You can implement default download logic here
// },
CourseDetailSubjectsProps) {
  const [currentVideoUrl, setCurrentVideoUrl] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isLockModalOpen, setIsLockModalOpen] = useState(false);
  const handlePlayClick = (mediaUrl: string) => {
    setCurrentVideoUrl(mediaUrl);
    setIsDialogOpen(true);
  };
  const openLoackPopup = () => {
    setIsLockModalOpen(true);
  };

  const handleDialogOpenChange = (open: boolean) => {
    setIsDialogOpen(open);
  };

  const downloadFile = async (id: string, url: string) => {
    try {
      const response = await fetch(url, {
        method: "GET",
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch file: ${response.statusText}`);
      }

      const contentType = response.headers.get("Content-Type");
      const disposition = response.headers.get("Content-Disposition");

      let filename = id; // Default filename

      // Try to extract filename from Content-Disposition header
      if (disposition && disposition.includes("filename=")) {
        const match = disposition.match(/filename="?([^"]+)"?/);
        if (match) {
          filename = match[1];
        }
      } else if (contentType) {
        // Fallback: Try to infer extension from Content-Type
        const extension = contentType.split("/")[1];
        filename = `${id}.${extension}`;
      }

      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);

      const link = document.createElement("a");
      link.href = blobUrl;
      link.download = filename;

      document.body.appendChild(link);
      link.click();

      // Cleanup
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error("Error downloading file:", error);
    }
  };

  return (
    <div>
      {courseMaterialDetails?.length <= 0 ? (
        <p className="text-center mt-6">No Subjects Found</p>
      ) : (
        <div className="rounded-3xl bg-white py-2 px-2 sm:px-8 mt-4 shadow-custom">
          {courseMaterialDetails?.map((item: CourseMaterial, index: number) => (
            <Accordion type="single" collapsible key={`subject-${index}`}>
              <AccordionItem
                value={`item-${index}`}
                className={`${
                  courseMaterialDetails.length - 1 === index
                    ? "border-b-0 "
                    : ""
                }`}
              >
                <AccordionTrigger className="data-[state=open]:text-primary text-lg font-medium">
                  {item.subject}
                </AccordionTrigger>
                <AccordionContent>
                  {item.chapters?.length <= 0 ? (
                    <div>No chapters available now</div>
                  ) : (
                    <>
                      <p className="text-[#0006] text-xs">
                        {item?.chapters?.length} Chapters
                      </p>
                      {item.chapters.map(
                        (chapter: Chapter, chapterIndex: number) => (
                          <Accordion
                            type="single"
                            collapsible
                            key={`chapter${chapterIndex}`}
                          >
                            <AccordionItem
                              value={`sub-item-${chapterIndex}`}
                              className="border-b-0"
                            >
                              <AccordionTrigger className="text-sm">
                                {chapterIndex + 1}. {chapter.title}
                              </AccordionTrigger>
                              <AccordionContent>
                                <div className="flex flex-col gap-4 px-2 mt-2">
                                  {chapter.video?.map((vid, vidIndex) => (
                                    <div
                                      key={`video-${vidIndex}`}
                                      className={`rounded-xl bg-white p-2 flex gap-4 relative h-full ${
                                        vid?.type_of_material !== "demo" &&
                                        " opacity-50"
                                      }`}
                                      style={{
                                        boxShadow:
                                          "0px 4px 10px 0px rgba(116, 116, 116, 0.10)",
                                      }}
                                    >
                                      <div
                                        className={`video w-fit ${
                                          vid?.type_of_material === "demo"
                                            ? "cursor-pointer"
                                            : ""
                                        }  `}
                                        onClick={() => {
                                          vid?.type_of_material === "demo"
                                            ? handlePlayClick(vid.source)
                                            : openLoackPopup();
                                        }}
                                      >
                                        <div
                                          className={`relative h-14 w-14 sm:h-20 sm:w-20 rounded-xl overflow-hidden  bg-slate-100`}
                                        >
                                          <img
                                            src={vid.thumbnail}
                                            alt="Video thumbnail"
                                            className="w-full h-full object-cover"
                                          />
                                          <div className="absolute transform -translate-y-1/2 left-1/2 -translate-x-1/2 top-1/2">
                                            <div className=" bg-opal rounded-full w-8 h-8 flex items-center justify-center">
                                              <FaPlay className="text-white ml-1" />
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="w-full">
                                        <p className="text-xs sm:text-base font-semibold">
                                          {vid.material_name}
                                        </p>
                                        <div className="mt-1 text-[#00000066] flex items-center gap-1 text-xs">
                                          <IoTimeOutline /> 21:02 mins
                                        </div>
                                      </div>
                                      {vid?.type_of_material !== "demo" && (
                                        <div className="">
                                          <div className=" flex items-center justify-end mr-4 h-full ">
                                            <div
                                              className="bg-aquamarine  rounded-full text-primary  h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center cursor-pointer"
                                              onClick={() => {
                                                openLoackPopup();
                                              }}
                                            >
                                              <FaLock className="text-base" />
                                            </div>
                                          </div>
                                        </div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                                <div className="flex flex-col gap-4 px-2 mt-2">
                                  {chapter.docs?.map((doc, docIndex) => (
                                    <div
                                      key={`doc-${docIndex}`}
                                      className="rounded-xl bg-white p-2 flex gap-4 relative h-full"
                                      style={{
                                        boxShadow:
                                          "0px 4px 10px 0px rgba(116, 116, 116, 0.10)",
                                      }}
                                    >
                                      <div className="download_pdf w-fit cursor-pointer">
                                        <div className="h-14 w-14 overflow-hidden bg-[#f100001a] rounded-lg flex justify-center items-center">
                                          <PDFIcon />
                                        </div>
                                      </div>
                                      <div className="w-full">
                                        <p className="text-xs sm:text-base font-semibold">
                                          {doc.material_name}
                                        </p>
                                      </div>
                                      <div className="download_pdf cursor-pointer">
                                        {doc?.type_of_material === "demo" ? (
                                          <div
                                            className="flex items-center justify-end h-full w-6 sm:w-10 mr-4"
                                            onClick={() =>
                                              downloadFile(doc.id, doc.source)
                                            }
                                          >
                                            <ChapterDownloadIcon />
                                          </div>
                                        ) : (
                                          <div className=" flex items-center justify-end mr-4 h-full ">
                                            <div className="bg-aquamarine  rounded-full text-primary  h-8 w-8 sm:h-10 sm:w-10 flex items-center justify-center">
                                              <FaLock className="text-base" />
                                            </div>
                                          </div>
                                        )}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </AccordionContent>
                            </AccordionItem>
                          </Accordion>
                        )
                      )}
                    </>
                  )}
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          ))}
          <CourseVideoDialog
            isOpen={isDialogOpen}
            onOpenChange={handleDialogOpenChange}
            videoUrl={currentVideoUrl}
          />
          <Modal
            open={isLockModalOpen}
            onCancel={() => setIsLockModalOpen(false)}
            footer={null}
            centered
            width={400}
            closable={false}
            bodyStyle={{
              padding: "10px 10px",
              textAlign: "center",
              borderRadius: "20px",
            }}
          >
            <div className="flex justify-end">
              <p
                className="font-semibold cursor-pointer"
                onClick={() => setIsLockModalOpen(false)}
              >
                close
              </p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="h-14 w-14">
                <img
                  src="/assets/course/lockedcourse.webp"
                  className="w-full h-full object-cover"
                />
              </div>
              <p className="text-xl font-bold">Can’t Download!</p>
              <p className="text-gray-600 mb-4">
                Access the videos through our App
              </p>
            </div>
          </Modal>
        </div>
      )}
    </div>
  );
}
