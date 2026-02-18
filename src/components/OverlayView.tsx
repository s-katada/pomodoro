import { Maximize2 } from "lucide-react";
import { formatTime } from "@/lib/utils";
import { type Phase, type PomodoroState, STATE_FLOW } from "@/types/pomodoro";

const PHASE_DOT_COLORS: Record<Phase, string> = {
  work: "bg-red-400",
  shortBreak: "bg-green-400",
  longBreak: "bg-blue-400",
};

interface OverlayViewProps {
  state: PomodoroState;
  onExpand: () => void;
}

export function OverlayView({ state, onExpand }: OverlayViewProps) {
  return (
    <div
      className="flex h-screen w-screen cursor-pointer items-center gap-3 bg-neutral-900/70 backdrop-blur-md rounded-xl px-4"
      onClick={onExpand}
      data-tauri-drag-region
    >
      <div className="flex gap-1">
        {STATE_FLOW.filter((_, i) => i % 2 === 0).map((phase, i) => (
          <div
            key={i}
            className={`h-2 w-2 rounded-full ${
              i < state.completedSessions
                ? PHASE_DOT_COLORS[phase]
                : i === state.completedSessions && state.phase === "work"
                  ? PHASE_DOT_COLORS[phase] + " animate-pulse"
                  : "bg-white/20"
            }`}
          />
        ))}
      </div>
      <span className="flex-1 text-sm font-mono font-medium text-white/90 tabular-nums">
        {formatTime(state.secondsLeft)}
      </span>
      <Maximize2 className="h-3.5 w-3.5 text-white/40" />
    </div>
  );
}
