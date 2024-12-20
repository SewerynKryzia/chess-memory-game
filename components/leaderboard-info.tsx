import Link from "next/link";
import LeaderboardForm from "./leaderboard-form";
import { getScoreRank } from "@/actions/scoreActions";
import { LEADERBOARD_POSITIONS } from "@/lib/settings";
import { useEffect, useState } from "react";

export default function LeaderboardInfo({ score }: { score: number }) {
  const [rank, setRank] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  useEffect(() => {
    const fetchRank = async () => {
      setIsLoading(true);
      const data = await getScoreRank(score);
      if (typeof data === "number") {
        setRank(data + 1);
      }
      setIsLoading(false);
    };
    fetchRank().catch(console.error);
  }, [rank, score]);

  return isLoading ? (
    <div className="flex flex-col items-center justify-center gap-y-2 sm:my-4">
      Loading...
    </div>
  ) : (
    <div className="my-1 flex flex-col items-center justify-center gap-y-2 sm:my-4">
      <p className="inline-block text-center text-slate-50 sm:text-xl md:text-2xl">
        Your score is <span className="font-semibold">{score}</span>
      </p>
      {typeof rank === "number" &&
      rank <= LEADERBOARD_POSITIONS &&
      score > 0 ? (
        <>
          <p className="mx-1 inline-block text-center sm:mx-4 sm:my-1">
            Congratulation you rank{" "}
            <span className="font-semibold">{rank}</span>
          </p>
          <p className="mx-1 inline-block text-center sm:mx-4 sm:my-1">
            Add your nickname to join the leaderboard
          </p>
          <LeaderboardForm score={score} />
          <span className="text-sm sm:mt-2 sm:text-base">-OR-</span>
        </>
      ) : (
        <p className="mx-1 inline-block text-center sm:mx-4">
          Unfortunately your score is too low to get you on the{" "}
          <Link className="text-sky-400 hover:underline" href="/leaderboard">
            leaderboard
          </Link>
          .
        </p>
      )}
    </div>
  );
}
