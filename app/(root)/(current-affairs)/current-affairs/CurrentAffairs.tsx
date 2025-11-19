import BreadCrumb from "@/components/shared/BreadCrumb";
import CurrentAffairsCategoryTab from "./CurrentAffairsCategoryTab";

export default function CurrentAffairs() {
  return (
    <div className="container mx-auto">
      <div className="w-full">
        <p className="text-4xl font-medium mb-4 mt-10">Current Affairs</p>
        <BreadCrumb
          path={[
            { name: "Home", path: "/" },
            { name: "Current Affairs", path: "/current-affairs" },
          ]}
        />
      </div>
      <div className="mb-16">
        <CurrentAffairsCategoryTab />
      </div>
    </div>
  );
}
