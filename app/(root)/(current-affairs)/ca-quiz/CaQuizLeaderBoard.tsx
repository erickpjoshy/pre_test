"use client";
import BreadCrumb from "@/components/shared/BreadCrumb";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useCaQuizResult } from "@/services/api";

type BreadCrumbPath = {
  name: string;
  path: string;
};

interface LeaderBoard {
  range: string;
  students: number;
}

export default function CaQuizLeaderBoard({
  caType,
  weeklyCaSlug,
}: {
  caType: string;
  weeklyCaSlug: string;
}) {
  const breadcrumbPaths: BreadCrumbPath[] = [
    { name: "Home", path: "/" },
    { name: "Current Affairs", path: "/current-affairs" },
    { name: "Leaderboard", path: "/quiz/leaderboard" },
  ];

  const {
    data: resultData,
    isLoading,
    isError,
  } = useCaQuizResult(caType, weeklyCaSlug);

  const getOrdinalSuffix = (num: number) => {
    if (num % 100 >= 11 && num % 100 <= 13) {
      return "th";
    }
    switch (num % 10) {
      case 1:
        return "st";
      case 2:
        return "nd";
      case 3:
        return "rd";
      default:
        return "th";
    }
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError || !resultData) {
    return <div>Error fetching data or no data available.</div>;
  }

  const leaderboardData = resultData.leaderboard;

  return (
    <div className="container mx-auto mb-20">
      <BreadCrumb path={breadcrumbPaths} />
      <div className="bg-[#FFFDE6] border rounded-xl overflow-hidden p-4 md:p-8 flex flex-col gap-4 mt-8">
        <div className="flex items-start justify-between">
          <div className="flex flex-col gap-2">
            <p className="text-lg text-green-600 font-semibold">
              Congratulations
            </p>
            <p className="text-lg md:text-3xl font-semibold">
              {leaderboardData.message}
            </p>
            <p className="text-xs md:text-base text-gray-400">
              Amazing work! Keep it up for more daily challenges!
            </p>
          </div>
          <div className="overflow-hidden w-24 md:h-24">
            <img
              src="/assets/quiz/crown.webp"
              alt="Crown"
              className="w-full h-full"
            />
          </div>
        </div>
      </div>

      <div className="mt-8">
        <div className="bg-green-100 rounded-2xl p-4 md:p-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Avatar className="md:w-[4rem] md:h-[4rem]">
              <AvatarImage src="/assets/user/user.webp" />
              <AvatarFallback></AvatarFallback>
            </Avatar>
            <p className="text-xl md:text-3xl">
              {leaderboardData?.position}
              {getOrdinalSuffix(leaderboardData?.position)}
            </p>
          </div>
          <p className="text-lg md:text-2xl font-semibold text-green-400">
            {leaderboardData?.marks} Points
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4">
        {leaderboardData?.leaderboard.map(
          (entry: LeaderBoard, index: number) => (
            <div
              key={index}
              className="border rounded-2xl px-4 md:px-8 py-4 flex items-center justify-between"
            >
              <p className="text-base md:text-xl">{entry.students} Students</p>
              <p
                className={`text-base md:text-xl font-semibold ${
                  entry.range.includes("0% - 20%")
                    ? "text-red-400"
                    : entry.range.includes("40% - 60%") ||
                      entry.range.includes("20% - 40%")
                    ? "text-orange-400"
                    : "text-green-400"
                }`}
              >
                {entry.range} Points
              </p>
            </div>
          )
        )}
      </div>
    </div>
  );
}
