import { load } from "@tauri-apps/plugin-store";
import { defaultPreferences, type Preferences } from "../types";

const STORE_FILE = "nora-settings.json";
const KEY = "preferences";

export async function readPreferences(): Promise<Preferences> {
  try {
    const store = await load(STORE_FILE, { autoSave: 500 });
    const saved = await store.get<Partial<Preferences>>(KEY);
    return { ...defaultPreferences, ...(saved ?? {}) };
  } catch (error) {
    console.warn("NORA settings unavailable; using defaults.", error);
    return defaultPreferences;
  }
}

export async function writePreferences(value: Preferences): Promise<void> {
  try {
    const store = await load(STORE_FILE, { autoSave: 500 });
    await store.set(KEY, value);
    await store.save();
  } catch (error) {
    console.warn("Could not save NORA settings.", error);
  }
}
