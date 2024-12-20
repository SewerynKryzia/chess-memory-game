export default function Score({ score }: { score: number }) {
  return (
    <div className="order-4 mt-2 flex min-h-20 flex-1 flex-col items-center text-3xl text-slate-50 sm:mt-10 sm:text-5xl lg:order-3 lg:mt-4">
      <span className="text-xs font-semibold sm:mb-1">SCORE</span>
      <span>{score}</span>
    </div>
  );
}
