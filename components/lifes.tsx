import Life from "./life";

export default function Lifes({ lifes }: { lifes: number }) {
  return (
    <div className="order-3 min-h-16 flex-1 items-center text-center lg:order-2 lg:mt-2">
      <span className="inline-block text-xs font-semibold text-slate-50 sm:mb-2">
        LIFES
      </span>
      <div className="flex flex-wrap items-center gap-2">
        {[...Array(lifes)].map((_, index) => {
          return <Life key={index} />;
        })}
      </div>
    </div>
  );
}
