import { load } from "@tauri-apps/plugin-store";
import { defaultPreferences, type Preferences } from "../types";

export interface LocalProfile {
  id: string;
  name: string;
  description: string;
  preferences: Preferences;
  createdAt: string;
  updatedAt: string;
}

interface ProfileData {
  profiles: LocalProfile[];
  activeProfileId: string;
}

const STORE_FILE = "nora-settings.json";
const KEY = "profiles-v1";

function createId(): string {
  return `profile-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

export function createProfile(name: string, preferences: Preferences, description = "Personal configuration"): LocalProfile {
  const now = new Date().toISOString();
  return {
    id: createId(),
    name: name.trim(),
    description: description.trim() || "Personal configuration",
    preferences: { ...preferences },
    createdAt: now,
    updatedAt: now
  };
}

export async function readProfiles(currentPreferences: Preferences): Promise<ProfileData> {
  const store = await load(STORE_FILE, { autoSave: 500 });
  const saved = await store.get<Partial<ProfileData>>(KEY);
  if (Array.isArray(saved?.profiles) && saved.profiles.length > 0) {
    const profiles = saved.profiles.filter(profile =>
      profile && typeof profile.id === "string" && typeof profile.name === "string" &&
      profile.preferences && typeof profile.preferences === "object"
    ).map(profile => ({
      ...profile,
      preferences: { ...defaultPreferences, ...profile.preferences }
    }));
    if (profiles.length > 0) {
      const activeProfileId = profiles.some(profile => profile.id === saved.activeProfileId)
        ? saved.activeProfileId!
        : profiles[0].id;
      return { profiles, activeProfileId };
    }
  }
  const initial = createProfile("Default", currentPreferences, "Your starting NORA configuration");
  const data = { profiles: [initial], activeProfileId: initial.id };
  await writeProfiles(data);
  return data;
}

export async function writeProfiles(data: ProfileData): Promise<void> {
  const store = await load(STORE_FILE, { autoSave: 500 });
  await store.set(KEY, data);
  await store.save();
}
