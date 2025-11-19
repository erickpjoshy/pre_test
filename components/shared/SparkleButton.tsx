import { SparkleIcon } from "@/public/assets/SvgIcons";

export default function SparkleButton({
  text = "Your Path to Success",
  border = true,
}) {
  return (
    <div
      className={`${
        border ? "border border-ruby" : ""
      } bg-blush w-fit h-fit flex gap-2 items-center text-ruby font-medium text-xs px-2 py-1 rounded-full`}
    >
      <div>
        <SparkleIcon />
      </div>
      <p>{text}</p>
    </div>
  );
}
