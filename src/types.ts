export type Page = "launcher" | "bloxd" | "overview" | "crosshair" | "hud" | "cosmetics" | "profiles" | "settings";

export interface Preferences {
  accent: "purple" | "violet" | "blue";
  compactMode: boolean;
  animations: boolean;
  showWelcome: boolean;
}

export const defaultPreferences: Preferences = {
  accent: "purple",
  compactMode: false,
  animations: true,
  showWelcome: true
};
