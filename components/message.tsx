// import GameInfo from "./game-info";
import { cn } from "@/lib/utils";
import GameInfo from "./game-info";
import LeaderboardInfo from "./leaderboard-info";
import StartBtn from "./start-btn";

type MessageProps = {
  isLoading: boolean;
  isOver: boolean;
  review: boolean;
  score: number;
  handleStart: () => void;
};

export default function Message({
  isLoading,
  isOver,
  score,
  review,
  handleStart,
}: MessageProps) {
  return (
    <div
      className={cn(
        "absolute left-1/2 top-1/2 z-50 flex min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center bg-slate-950/90 text-slate-50 sm:rounded-md sm:border sm:border-white/50 md:min-h-[80%] md:min-w-[80%]",
        review && "invisible",
      )}
    >
      {isOver && (
        <>
          <h2 className="my-1 text-base font-semibold tracking-wider sm:my-4 sm:text-2xl">
            GAME OVER
          </h2>
          <LeaderboardInfo score={score} />
        </>
      )}
      {!isOver && <GameInfo />}
      <StartBtn
        isLoading={isLoading}
        handleStart={handleStart}
        className="mb-2"
      >
        {isLoading ? "Loading..." : isOver ? "New game" : "Start"}
      </StartBtn>
    </div>
  );
}
