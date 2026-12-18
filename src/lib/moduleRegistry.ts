import { load } from "@tauri-apps/plugin-store";

export type ModuleId = "crosshair-studio" | "hud-studio" | "cosmetics-preview" | "local-profiles";
export type ModuleCategory = "PvP" | "Interface" | "Identity" | "Organization";

export interface ModuleSettingDefinition {
  id: string;
  label: string;
  description: string;
  defaultValue: boolean;
}
export interface ModuleDefinition {
  id: ModuleId;
  name: string;
  description: string;
  category: ModuleCategory;
  version: string;
  settings: ModuleSettingDefinition[];
}
export interface ModulePreference {
  enabled: boolean;
  settings: Record<string, boolean>;
}
export type ModuleState = Record<ModuleId, ModulePreference>;

export const moduleDefinitions: ModuleDefinition[] = [
  { id: "crosshair-studio", name: "Crosshair Studio", description: "Build and save crosshair designs in NORA's standalone preview.", category: "PvP", version: "1.0.0", settings: [{ id: "showGrid", label: "Preview alignment grid", description: "Show a subtle grid behind the crosshair preview.", defaultValue: false }] },
  { id: "hud-studio", name: "HUD Studio", description: "Arrange sample HUD elements on a local design canvas.", category: "Interface", version: "1.0.0", settings: [{ id: "snapToGrid", label: "Snap positions to grid", description: "Move elements in five-percent increments.", defaultValue: true }] },
  { id: "cosmetics-preview", name: "Cosmetics Preview", description: "Explore local appearance concepts without applying anything to Bloxd.", category: "Identity", version: "1.0.0", settings: [{ id: "previewGlow", label: "Preview lighting", description: "Show the soft lighting effect behind the character preview.", defaultValue: true }] },
  { id: "local-profiles", name: "Local Profiles", description: "Save, switch, import and export NORA preferences on this device.", category: "Organization", version: "1.0.0", settings: [{ id: "confirmDelete", label: "Confirm profile deletion", description: "Ask before permanently deleting a local profile.", defaultValue: true }] }
];

export const defaultModuleState: ModuleState = {
  "crosshair-studio": { enabled: true, settings: { showGrid: false } },
  "hud-studio": { enabled: true, settings: { snapToGrid: true } },
  "cosmetics-preview": { enabled: true, settings: { previewGlow: true } },
  "local-profiles": { enabled: true, settings: { confirmDelete: true } }
};

const STORE_FILE = "nora-settings.json";
const STORE_KEY = "modules-v1";

function cloneDefaultModuleState(): ModuleState {
  return Object.fromEntries(Object.entries(defaultModuleState).map(([id, preference]) => [
    id,
    { enabled: preference.enabled, settings: { ...preference.settings } }
  ])) as ModuleState;
}

export async function readModuleState(): Promise<ModuleState> {
  try {
    const store = await load(STORE_FILE, { autoSave: 500 });
    const saved = await store.get<Partial<Record<ModuleId, Partial<ModulePreference>>>>(STORE_KEY);
    const result = cloneDefaultModuleState();
    for (const definition of moduleDefinitions) {
      const entry = saved?.[definition.id];
      if (!entry || typeof entry !== "object") continue;
      result[definition.id].enabled = typeof entry.enabled === "boolean" ? entry.enabled : defaultModuleState[definition.id].enabled;
      for (const setting of definition.settings) {
        const value = entry.settings?.[setting.id];
        result[definition.id].settings[setting.id] = typeof value === "boolean" ? value : setting.defaultValue;
      }
    }
    return result;
  } catch (error) {
    console.warn("NORA module settings unavailable; using defaults.", error);
    return cloneDefaultModuleState();
  }
}

export async function writeModuleState(value: ModuleState): Promise<void> {
  const store = await load(STORE_FILE, { autoSave: 500 });
  await store.set(STORE_KEY, value);
  await store.save();
}
