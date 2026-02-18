import { Minimize2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CircularProgress } from "./CircularProgress";
import { PhaseControls } from "./PhaseControls";
import { SessionCounter } from "./SessionCounter";
import { formatTime } from "@/lib/utils";
import { PHASE_LABELS, type Phase, type PomodoroState } from "@/types/pomodoro";

const PHASE_COLORS: Record<Phase, string> = {
  work: "#ef4444",
  shortBreak: "#22c55e",
  longBreak: "#3b82f6",
};

interface FocusedViewProps {
  state: PomodoroState;
  progress: number;
  onToggle: () => void;
  onReset: () => void;
  onSkip: () => void;
  onMinimize: () => void;
}

export function FocusedView({
  state,
  progress,
  onToggle,
  onReset,
  onSkip,
  onMinimize,
}: FocusedViewProps) {
  return (
    <div
      className="flex h-screen w-screen flex-col items-center justify-between bg-neutral-900/95 backdrop-blur-xl rounded-2xl p-6"
      data-tauri-drag-region
    >
      <div className="flex w-full items-center justify-between" data-tauri-drag-region>
        <Badge variant="secondary" className="bg-white/10 text-white/80 border-0">
          {PHASE_LABELS[state.phase]}
        </Badge>
        <Button
          variant="ghost"
          size="icon"
          onClick={onMinimize}
          className="h-7 w-7 text-white/40 hover:text-white hover:bg-white/10"
        >
          <Minimize2 className="h-4 w-4" />
        </Button>
      </div>

      <CircularProgress
        progress={progress}
        size={200}
        strokeWidth={8}
        phaseColor={PHASE_COLORS[state.phase]}
      >
        <span className="text-4xl font-mono font-semibold text-white tabular-nums">
          {formatTime(state.secondsLeft)}
        </span>
      </CircularProgress>

      <PhaseControls
        isRunning={state.isRunning}
        onToggle={onToggle}
        onReset={onReset}
        onSkip={onSkip}
      />

      <SessionCounter completed={state.completedSessions} />
    </div>
  );
}
