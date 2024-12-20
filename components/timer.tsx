import { TIME } from "@/lib/settings";
import { useEffect, useState } from "react";

export default function Timer({
  start,
  handleTimeOver,
}: {
  start: boolean;
  handleTimeOver: () => void;
}) {
  const [time, setTime] = useState(TIME);

  useEffect(() => {
    if (start) {
      const myInterval = setInterval(() => {
        if (time > 0) {
          setTime(time - 1);
        }
      }, 1000);
      return () => {
        clearInterval(myInterval);
      };
    }
  }, [start, time]);

  useEffect(() => {
    if (start) {
      setTime(TIME);
    }
  }, [start]);

  useEffect(() => {
    if (time <= 0) {
      handleTimeOver();
    }
  }, [time, handleTimeOver]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;
  return (
    <div className="order-2 mt-2 flex min-h-16 flex-1 flex-col items-center text-3xl text-slate-50 sm:mb-4 sm:text-5xl lg:order-1 lg:mb-0 lg:mt-8">
      <span className="text-xs font-semibold">TIME</span>
      <span>
        {minutes < 10 ? `0${minutes}` : minutes}:
        {seconds < 10 ? `0${seconds}` : seconds}
      </span>
    </div>
  );
}
