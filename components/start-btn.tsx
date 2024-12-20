import { Button } from "./ui/button";

type StartBtnProps = {
  children?: React.ReactNode;
  className?: string;
  isLoading: boolean;
  handleStart: () => void;
};

export default function StartBtn({
  children,
  className,
  isLoading,
  handleStart,
}: StartBtnProps) {
  return (
    <Button
      onClick={handleStart}
      className={className}
      variant="secondary"
      size="lg"
      disabled={isLoading}
    >
      {children}
    </Button>
  );
}
