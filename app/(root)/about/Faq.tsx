"use client";
import SparkleButton from "@/components/shared/SparkleButton";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { useQAList } from "@/services/api";

export function FAQAccordion() {
  const { data: faqs } = useQAList();
  return (
    <div className="w-full mt-10">
      <Accordion type="single" collapsible>
        {faqs?.map((faq: any, index: number) => (
          <AccordionItem
            key={index}
            value={`item-${index + 1}`}
            className={index === faqs.length - 1 ? "border-none" : ""}
          >
            <AccordionTrigger w="w-6" h="h-6" color="text-black">
              <div className="flex items-center gap-4 md:gap-24 py-2 text-lg">
                <div className="w-full flex flex-col gap-2">
                  <div className="flex items-center gap-4">
                    <p>{String(index + 1).padStart(2, "0")}</p>

                    <p className="text-primary max-w-[17rem] md:max-w-full">
                      {faq.question}
                    </p>
                  </div>
                  <AccordionContent>
                    <p className="text-gray-400 leading-7 ml-9 max-w-[17rem] md:max-w-full">
                      {faq.answer}
                    </p>
                  </AccordionContent>
                </div>
              </div>
            </AccordionTrigger>
          </AccordionItem>
        ))}
      </Accordion>
    </div>
  );
}

export default function Faq() {
  return (
    <div className="container mx-auto p-16 mt-20 md:mt-10 mb-24 rounded-xl md:shadow-[0px_0px_31px_-4px_rgba(0,_0,_0,_0.05)] md:drop-shadow-sm">
      <div className="flex items-center flex-col pt-4 md:pt-10">
        <div className="w-full flex flex-col items-center">
          <SparkleButton text="Frequently Asked Questions" border={true} />
          <p className="text-2xl md:text-3xl font-medium mt-6">
            Everything You Need to Know
          </p>
        </div>
        <FAQAccordion />
      </div>
    </div>
  );
}
