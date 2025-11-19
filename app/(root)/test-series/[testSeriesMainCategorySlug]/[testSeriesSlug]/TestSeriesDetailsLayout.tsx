import TestSeriesLayout from "./TestSeriesDetailsLayouts/TestSeriesLayout";
import { Package } from "./TestSeriesDetails";

interface TestSeriesDetailsLayoutProps {
  onlinePackages: Package[];
  offlinePackages: Package[];
}

interface CardData {
  packageName: string;
  mode: string;
  totalTests: string;
  startingDate: string;
  feeDetails: string;
  scheduleFile: string;
  slug: string;
  purchased: boolean;
  purchase_id: string;
  free_exam_series: boolean;
  order_id: string;
}

interface TagData {
  name: string;
  description: string;
  content: string;
  cards?: CardData[];
}

export default function TestSeriesDetailsLayout({
  onlinePackages,
  offlinePackages,
}: TestSeriesDetailsLayoutProps) {
  const tagsData: TagData[] = [
    {
      name: "Online",
      description: "Description for Tag 1",
      content: "This is the content for Tag 1.",
      cards: onlinePackages.map((pkg) => ({
        packageName: pkg.package_name,
        mode: pkg.mode,
        totalTests: `${pkg.total_exams} tests`,
        startingDate: pkg.start_date,
        feeDetails: `₹${pkg.sale_price}/-`,
        scheduleFile: pkg.schedule,
        slug: pkg.slug,
        purchased: pkg.purchased,
        purchase_id: pkg.purchase_id,
        free_exam_series: pkg.free_exam_series,
        order_id: pkg?.order_id,
      })),
    },
    {
      name: "Offline",
      description: "Description for Tag 2",
      content: "This is the content for Tag 2.",
      cards: offlinePackages.map((pkg) => ({
        packageName: pkg.package_name,
        mode: pkg.mode,
        totalTests: `${pkg.total_exams} tests`,
        startingDate: pkg.start_date,
        feeDetails: `₹${pkg.sale_price}/-`,
        scheduleFile: pkg.schedule,
        slug: pkg.slug,
        purchased: pkg?.purchased,
        purchase_id: pkg?.purchase_id,
        free_exam_series: pkg.free_exam_series,
        order_id: pkg?.order_id,
      })),
    },
  ];

  return (
    <div>
      <TestSeriesLayout tags={tagsData} />
    </div>
  );
}
