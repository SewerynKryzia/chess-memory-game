import { Button } from "./ui/button";

export default function ReadyBtn({ handleReady }: { handleReady: () => void }) {
  return (
    <div className="order-1 flex min-h-20 flex-[2_2_0%] items-center justify-center lg:order-4">
      <Button onClick={handleReady} size="lg" variant="secondary">
        Ready To Answer
      </Button>
    </div>
  );
}
