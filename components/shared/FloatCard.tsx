import { ReactNode } from "react";

// Define the props interface
interface FloatCardProps {
  icon: ReactNode; // Accepts any React node (e.g., an SVG icon)
  count: string; // The count to display (e.g., "45K")
  text: string; // The text to display (e.g., "Study Courses")
}

export default function FloatCard({ icon, count, text }: FloatCardProps) {
  return (
    <div className="flex items-start bg-white px-3 md:px-3 py-2 md:py-3 rounded-xl gap-2 md:min-w-[11rem] max-w-[9rem] md:max-w-[11rem] shadow-lg">
      {icon}
      <div>
        <p className="text-primary text-xs md:text-base font-semibold md:leading-4">
          {count}K+
        </p>
        <p className="text-gray-500 font-semibold text-[9px] md:text-xs md:pt-1">
          {text}
        </p>
      </div>
    </div>
  );
}
