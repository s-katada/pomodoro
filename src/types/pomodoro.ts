export type Phase = "work" | "shortBreak" | "longBreak";

export type AppMode = "focused" | "overlay";

export const PHASE_DURATIONS: Record<Phase, number> = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export const PHASE_LABELS: Record<Phase, string> = {
  work: "Work",
  shortBreak: "Short Break",
  longBreak: "Long Break",
};

// 8-phase cycle: work, short, work, short, work, short, work, long
export const STATE_FLOW: Phase[] = [
  "work",
  "shortBreak",
  "work",
  "shortBreak",
  "work",
  "shortBreak",
  "work",
  "longBreak",
];

export interface PomodoroState {
  phase: Phase;
  phaseIndex: number;
  secondsLeft: number;
  isRunning: boolean;
  completedSessions: number;
}
