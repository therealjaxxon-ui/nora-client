export type Page = "launcher" | "bloxd" | "accounts" | "overview" | "crosshair" | "hud" | "cosmetics" | "profiles" | "settings" | "modules";

export type QuickMenuShortcut = "ShiftRight" | "F8" | "F9";

export interface Preferences {
  accent: "purple" | "violet" | "blue";
  compactMode: boolean;
  animations: boolean;
  showWelcome: boolean;
  quickMenuShortcut: QuickMenuShortcut;
}

export const defaultPreferences: Preferences = {
  accent: "purple",
  compactMode: false,
  animations: true,
  showWelcome: true,
  quickMenuShortcut: "ShiftRight"
};
