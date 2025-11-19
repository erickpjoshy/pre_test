import { useState } from "react";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";

interface FAQ {
  question: string;
  answer: string;
}

interface FAQAccordionProps {
  faqs: FAQ[];
}

export function FAQAccordion({ faqs }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const handleToggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="w-full">
      <Accordion type="single" collapsible>
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index + 1}`}>
            <AccordionTrigger
              onClick={() => handleToggle(index)}
              w="w-6"
              h="h-6"
              color="text-black"
            >
              <div className="flex items-center gap-4 md:gap-24 py-2 text-lg px-3">
                <div className="w-full flex flex-col gap-2">
                  <div className="flex items-center gap-4">
                    <p>{String(index + 1).padStart(2, "0")}</p>

                    <p
                      className={`max-w-[17rem] md:max-w-full transition-all duration-100 ease-in-out ${
                        openIndex === index ? "text-primary" : "text-black"
                      }`}
                    >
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

interface TestSeriesCourseDetailFaqProps {
  faqs: FAQ[];
}

export default function TestSeriesCourseDetailFaq({
  faqs,
}: TestSeriesCourseDetailFaqProps) {
  return (
    <div className="container mx-auto rounded-xl md:shadow-[0px_0px_31px_-4px_rgba(0,_0,_0,_0.05)] md:drop-shadow-sm">
      <FAQAccordion faqs={faqs} />
    </div>
  );
}
