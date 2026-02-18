import {
  isPermissionGranted,
  requestPermission,
  sendNotification,
} from "@tauri-apps/plugin-notification";
import { PHASE_LABELS, type Phase } from "@/types/pomodoro";

export async function notifyPhaseChange(nextPhase: Phase): Promise<void> {
  let permissionGranted = await isPermissionGranted();

  if (!permissionGranted) {
    const permission = await requestPermission();
    permissionGranted = permission === "granted";
  }

  if (permissionGranted) {
    const label = PHASE_LABELS[nextPhase];
    const body =
      nextPhase === "work"
        ? "Time to focus!"
        : `Take a ${label.toLowerCase()}!`;

    sendNotification({
      title: `Pomodoro - ${label}`,
      body,
    });
  }
}
