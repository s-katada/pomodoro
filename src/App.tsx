import { FocusedView } from "@/components/FocusedView";
import { OverlayView } from "@/components/OverlayView";
import { usePomodoro } from "@/hooks/usePomodoro";
import { useTauriWindow } from "@/hooks/useTauriWindow";
import { notifyPhaseChange } from "@/lib/notifications";

export default function App() {
  const { state, toggleRunning, reset, skip, progress } =
    usePomodoro(notifyPhaseChange);
  const { mode, switchToOverlay, switchToFocused } = useTauriWindow();

  if (mode === "overlay") {
    return <OverlayView state={state} onExpand={switchToFocused} />;
  }

  return (
    <FocusedView
      state={state}
      progress={progress}
      onToggle={toggleRunning}
      onReset={reset}
      onSkip={skip}
      onMinimize={switchToOverlay}
    />
  );
}
