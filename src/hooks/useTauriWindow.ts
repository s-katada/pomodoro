import { useState, useCallback } from "react";
import { getCurrentWindow, LogicalSize, LogicalPosition } from "@tauri-apps/api/window";
import type { AppMode } from "@/types/pomodoro";

export function useTauriWindow() {
  const [mode, setMode] = useState<AppMode>("focused");

  const switchToOverlay = useCallback(async () => {
    const win = getCurrentWindow();
    await win.setSize(new LogicalSize(200, 60));
    await win.setPosition(new LogicalPosition(16, 16));
    await win.setAlwaysOnTop(true);
    setMode("overlay");
  }, []);

  const switchToFocused = useCallback(async () => {
    const win = getCurrentWindow();
    await win.setAlwaysOnTop(false);
    await win.setSize(new LogicalSize(380, 480));
    await win.center();
    setMode("focused");
  }, []);

  return { mode, switchToOverlay, switchToFocused };
}
