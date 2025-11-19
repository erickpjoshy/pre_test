import { useRouter } from 'next/navigation';
import { FiDownload } from 'react-icons/fi';

interface CardProps {
  card: {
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
  };
}

export default function TestSeriesCard({ card }: CardProps) {
  const isOffline = card.mode === 'offline';
  const router = useRouter();

  return (
    <div className="border rounded-2xl p-4 max-w-md flex flex-col h-full">
      <p className="text-lg md:text-xl font-semibold text-primary line-clamp-2">
        {card.packageName}
      </p>
      <div className="border-b my-2"></div>

      <div className="grid grid-cols-12 gap-y-2 my-4">
        <p className="col-span-4 text-sm">Package</p>
        <p className="col-span-1 text-sm">:</p>
        <p className="col-span-7 text-sm font-medium line-clamp-2">
          {card.packageName}
        </p>

        <p className="col-span-4 text-sm">Mode</p>
        <p className="col-span-1 text-sm">:</p>
        <p className="col-span-7 text-sm font-medium">{card.mode}</p>

        <p className="col-span-4 text-sm">Total tests</p>
        <p className="col-span-1 text-sm">:</p>
        <p className="col-span-7 text-sm font-medium">{card.totalTests}</p>

        <p className="col-span-4 text-sm">Starting date</p>
        <p className="col-span-1 text-sm">:</p>
        <p className="col-span-7 text-sm font-medium">{card.startingDate}</p>

        <p className="col-span-4 text-sm">Fee details</p>
        <p className="col-span-1 text-sm">:</p>
        <p className="col-span-7 text-sm font-medium">
          {card.free_exam_series ? 'Free' : card.feeDetails}
        </p>
      </div>

      <div className="flex gap-2 mt-auto max-w-[90%]">
        {/* Always show the Schedule button */}
        <a href={card.scheduleFile} download className="w-full">
          <button className="flex items-center gap-1 border border-primary rounded-xl px-4 py-2 text-primary w-full justify-center hover:shadow-lg">
            <span className="text-sm">Schedule</span>{' '}
            <FiDownload className="h-4 w-4" />
          </button>
        </a>

        {/* Conditionally render the Buy Now button */}
        {!isOffline && (
          <button
            // onClick={() => {
            //   if (card.purchased) {
            //     navigate(
            //       `/purchased-test-series?razorpay_orderId=${card?.purchase_id}&orderId=${card?.order_id}`
            //     );
            //   } else {
            //     navigate(`/test-series/details/${card.slug}`); // Navigate to details page if not purchased
            //   }
            // }}
            onClick={() => {
              router.push(`/test-series/details/${card.slug}`); // Navigate to details page if not purchased
            }}
            className="flex items-center gap-1 bg-primary border border-primary rounded-xl px-6 py-2 text-white w-full justify-center hover:shadow-lg hover:bg-primary/90"
          >
            <span className="text-sm">
              {card.free_exam_series ? 'Free' : 'Buy Now'}
            </span>
          </button>
        )}
      </div>
    </div>
  );
}
