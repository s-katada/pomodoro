import { Play, Pause, RotateCcw, SkipForward } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PhaseControlsProps {
  isRunning: boolean;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
}

export function PhaseControls({
  isRunning,
  onToggle,
  onReset,
  onSkip,
}: PhaseControlsProps) {
  return (
    <div className="flex items-center gap-3">
      <Button variant="ghost" size="icon" onClick={onReset} className="text-white/60 hover:text-white hover:bg-white/10">
        <RotateCcw className="h-5 w-5" />
      </Button>
      <Button
        size="icon"
        onClick={onToggle}
        className="h-12 w-12 rounded-full bg-white/15 hover:bg-white/25 text-white"
      >
        {isRunning ? (
          <Pause className="h-6 w-6" />
        ) : (
          <Play className="h-6 w-6 ml-0.5" />
        )}
      </Button>
      <Button variant="ghost" size="icon" onClick={onSkip} className="text-white/60 hover:text-white hover:bg-white/10">
        <SkipForward className="h-5 w-5" />
      </Button>
    </div>
  );
}
