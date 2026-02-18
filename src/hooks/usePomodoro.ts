import { useCallback, useState } from "react";
import { useInterval } from "./useInterval";
import {
  PHASE_DURATIONS,
  STATE_FLOW,
  type Phase,
  type PomodoroState,
} from "@/types/pomodoro";

export function usePomodoro(onPhaseComplete?: (nextPhase: Phase) => void) {
  const [state, setState] = useState<PomodoroState>({
    phase: STATE_FLOW[0],
    phaseIndex: 0,
    secondsLeft: PHASE_DURATIONS[STATE_FLOW[0]],
    isRunning: false,
    completedSessions: 0,
  });

  const advancePhase = useCallback(
    (current: PomodoroState) => {
      const nextIndex = (current.phaseIndex + 1) % STATE_FLOW.length;
      const nextPhase = STATE_FLOW[nextIndex];
      const completedSessions =
        current.phase === "work"
          ? current.completedSessions + 1
          : current.completedSessions;

      onPhaseComplete?.(nextPhase);

      return {
        phase: nextPhase,
        phaseIndex: nextIndex,
        secondsLeft: PHASE_DURATIONS[nextPhase],
        isRunning: false,
        completedSessions,
      };
    },
    [onPhaseComplete],
  );

  const tick = useCallback(() => {
    setState((prev) => {
      if (prev.secondsLeft <= 1) {
        return advancePhase(prev);
      }
      return { ...prev, secondsLeft: prev.secondsLeft - 1 };
    });
  }, [advancePhase]);

  useInterval(tick, state.isRunning ? 1000 : null);

  const toggleRunning = useCallback(() => {
    setState((prev) => ({ ...prev, isRunning: !prev.isRunning }));
  }, []);

  const reset = useCallback(() => {
    setState((prev) => ({
      ...prev,
      secondsLeft: PHASE_DURATIONS[prev.phase],
      isRunning: false,
    }));
  }, []);

  const skip = useCallback(() => {
    setState((prev) => advancePhase(prev));
  }, [advancePhase]);

  const progress =
    1 - state.secondsLeft / PHASE_DURATIONS[state.phase];

  return { state, toggleRunning, reset, skip, progress };
}
