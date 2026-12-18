import { useEffect, useMemo, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { Copy, Plus, Save, Trash2, UserRound, Check, RotateCcw, Download, Upload } from "lucide-react";
import { createProfile, readProfiles, writeProfiles, type LocalProfile } from "../lib/profiles";
import { defaultPreferences, type Preferences } from "../types";
import "./Profiles.css";

type ProfileData = { profiles: LocalProfile[]; activeProfileId: string };

export function Profiles({ preferences, updatePreferences, confirmDelete = true }: { preferences: Preferences; updatePreferences: (next: Preferences) => void; confirmDelete?: boolean }) {
  const [data, setData] = useState<ProfileData>({ profiles: [], activeProfileId: "" });
  const [loaded, setLoaded] = useState(false);
  const [newName, setNewName] = useState("");
  const [renameValue, setRenameValue] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const importInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    readProfiles(preferences).then(saved => {
      setData(saved);
      setLoaded(true);
    }).catch(() => {
      setError("NORA could not read local profiles. Check that local storage is available.");
    });
  }, []);

  useEffect(() => {
    if (loaded) {
      const active = data.profiles.find(profile => profile.id === data.activeProfileId);
      if (active) setRenameValue(active.name);
      writeProfiles(data).catch(() => setError("Could not save profile changes to this device."));
    }
  }, [data, loaded]);

  const activeProfile = useMemo(
    () => data.profiles.find(profile => profile.id === data.activeProfileId),
    [data]
  );

  const activate = (profile: LocalProfile) => {
    setData(old => ({ ...old, activeProfileId: profile.id }));
    updatePreferences({ ...defaultPreferences, ...profile.preferences });
    setNotice(`Applied “${profile.name}” settings.`);
    setError("");
  };

  const addProfile = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const name = newName.trim();
    if (!name) return;
    if (data.profiles.some(profile => profile.name.toLowerCase() === name.toLowerCase())) {
      setError("A profile with that name already exists.");
      return;
    }
    const profile = createProfile(name, preferences);
    setData(old => ({ profiles: [...old.profiles, profile], activeProfileId: profile.id }));
    setNewName("");
    setError("");
    setNotice(`Created “${name}”.`);
  };

  const renameProfile = () => {
    if (!activeProfile) return;
    const name = renameValue.trim();
    if (!name) {
      setError("Profile names cannot be empty.");
      return;
    }
    if (data.profiles.some(profile => profile.id !== activeProfile.id && profile.name.toLowerCase() === name.toLowerCase())) {
      setError("A profile with that name already exists.");
      return;
    }
    setData(old => ({
      ...old,
      profiles: old.profiles.map(profile => profile.id === activeProfile.id
        ? { ...profile, name, updatedAt: new Date().toISOString() }
        : profile)
    }));
    setError("");
    setNotice("Profile renamed.");
  };

  const saveCurrent = () => {
    if (!activeProfile) return;
    setData(old => ({
      ...old,
      profiles: old.profiles.map(profile => profile.id === activeProfile.id
        ? { ...profile, preferences: { ...preferences }, updatedAt: new Date().toISOString() }
        : profile)
    }));
    setNotice(`Saved current settings to “${activeProfile.name}”.`);
    setError("");
  };

  const duplicateProfile = () => {
    if (!activeProfile) return;
    const base = `${activeProfile.name} copy`;
    let name = base;
    let suffix = 2;
    while (data.profiles.some(profile => profile.name.toLowerCase() === name.toLowerCase())) {
      name = `${base} ${suffix++}`;
    }
    const duplicate = createProfile(name, activeProfile.preferences, activeProfile.description);
    setData(old => ({ profiles: [...old.profiles, duplicate], activeProfileId: duplicate.id }));
    updatePreferences({ ...duplicate.preferences });
    setRenameValue(name);
    setNotice(`Duplicated as “${name}”.`);
    setError("");
  };

  const exportProfiles = () => {
    const payload = { format: "nora-profiles", version: 1, exportedAt: new Date().toISOString(), profiles: data.profiles };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "nora-profiles.json";
    link.click();
    URL.revokeObjectURL(url);
    setNotice(`Exported ${data.profiles.length} profile(s).`);
    setError("");
  };

  const importProfiles = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      if (file.size > 1024 * 1024) throw new Error("Profile file is larger than 1 MB.");
      const parsed: unknown = JSON.parse(await file.text());
      const candidates = Array.isArray(parsed)
        ? parsed
        : parsed && typeof parsed === "object" && "profiles" in parsed && Array.isArray((parsed as { profiles: unknown }).profiles)
          ? (parsed as { profiles: unknown[] }).profiles
          : null;
      if (!candidates || candidates.length === 0) throw new Error("This file does not contain any NORA profiles.");
      const imported: LocalProfile[] = [];
      for (const candidate of candidates) {
        if (!candidate || typeof candidate !== "object") continue;
        const item = candidate as Partial<LocalProfile>;
        if (typeof item.name !== "string" || !item.preferences || typeof item.preferences !== "object") continue;
        const base = item.name.trim().slice(0, 32) || "Imported profile";
        let name = base;
        let suffix = 2;
        while ([...data.profiles, ...imported].some(profile => profile.name.toLowerCase() === name.toLowerCase())) {
          name = `${base.slice(0, 26)} (${suffix++})`;
        }
        const safePreferences = { ...defaultPreferences, ...item.preferences };
        if (!["purple", "violet", "blue"].includes(safePreferences.accent)) safePreferences.accent = defaultPreferences.accent;
        safePreferences.compactMode = Boolean(safePreferences.compactMode);
        safePreferences.animations = Boolean(safePreferences.animations);
        safePreferences.showWelcome = Boolean(safePreferences.showWelcome);
        imported.push(createProfile(name, safePreferences, typeof item.description === "string" ? item.description : "Imported profile"));
      }
      if (imported.length === 0) throw new Error("No valid profiles were found in that file.");
      setData(old => ({ ...old, profiles: [...old.profiles, ...imported] }));
      setNotice(`Imported ${imported.length} profile(s).`);
      setError("");
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Could not import this profile file.");
    } finally {
      event.target.value = "";
    }
  };

  const deleteProfile = () => {
    if (!activeProfile || data.profiles.length <= 1) return;
    if (confirmDelete && !window.confirm(`Delete the profile “${activeProfile.name}”? This cannot be undone.`)) return;
    const remaining = data.profiles.filter(profile => profile.id !== activeProfile.id);
    const next = remaining[0];
    setData({ profiles: remaining, activeProfileId: next.id });
    updatePreferences({ ...next.preferences });
    setRenameValue(next.name);
    setNotice(`Deleted “${activeProfile.name}”.`);
    setError("");
  };

  if (!loaded && !error) return <div className="page-stack"><div className="page-heading"><div className="eyebrow">YOUR CONFIGURATIONS</div><h1>Profiles</h1><p>Loading local profiles…</p></div></div>;

  return <div className="page-stack profiles-page">
    <div className="page-heading"><div className="eyebrow">YOUR CONFIGURATIONS</div><h1>Profiles</h1><p>Save different NORA appearance and experience settings on this device.</p></div>

    <section className="settings-panel">
      <div className="panel-heading"><div className="panel-icon"><UserRound size={18}/></div><div><h3>Local profiles</h3><p>{data.profiles.length} saved profile{data.profiles.length === 1 ? "" : "s"} · stored on this device</p></div><span className="profiles-local-tag">LOCAL ONLY</span></div>
      <div className="profile-tools"><button className="button crosshair-secondary" onClick={exportProfiles}><Download size={14}/> Export profiles</button><button className="button crosshair-secondary" onClick={() => importInput.current?.click()}><Upload size={14}/> Import profiles</button><input ref={importInput} className="profile-file-input" type="file" accept=".json,application/json" onChange={importProfiles}/></div>
      <div className="profile-list">
        {data.profiles.map(profile => <button key={profile.id} className={`profile-row ${data.activeProfileId === profile.id ? "selected" : ""}`} onClick={() => activate(profile)}>
          <div className="profile-symbol"><UserRound size={17}/></div>
          <div className="profile-info"><strong>{profile.name}</strong><small>{profile.description}</small></div>
          {data.activeProfileId === profile.id && <span className="profile-active"><Check size={14}/> ACTIVE</span>}
        </button>)}
      </div>
    </section>

    <div className="profiles-columns">
      <section className="settings-panel">
        <div className="panel-heading"><div className="panel-icon"><Plus size={18}/></div><div><h3>Create a profile</h3><p>Start a new profile using your current settings.</p></div></div>
        <form className="profile-create-form" onSubmit={addProfile}>
          <label className="field-label" htmlFor="new-profile-name">PROFILE NAME</label>
          <input id="new-profile-name" className="text-input" value={newName} maxLength={32} onChange={event => setNewName(event.target.value)} placeholder="e.g. Competitive, Casual…" />
          <button className="button button-primary" type="submit" disabled={!newName.trim()}><Plus size={14}/> Create profile</button>
        </form>
      </section>

      <section className="settings-panel">
        <div className="panel-heading"><div className="panel-icon"><Save size={18}/></div><div><h3>Manage active profile</h3><p>{activeProfile ? `Editing “${activeProfile.name}”.` : "Choose a profile to manage."}</p></div></div>
        {activeProfile && <div className="profile-management">
          <label className="field-label" htmlFor="rename-profile">PROFILE NAME</label>
          <div className="profile-rename-row"><input id="rename-profile" className="text-input" value={renameValue} maxLength={32} onChange={event => setRenameValue(event.target.value)}/><button className="button crosshair-secondary" onClick={renameProfile} disabled={!renameValue.trim()}>Rename</button></div>
          <p className="profile-help">Profiles store your accent colour, compact mode, animations and welcome-panel preference.</p>
          <div className="profile-action-row">
            <button className="button button-primary" onClick={saveCurrent}><Save size={14}/> Save current settings</button>
            <button className="button crosshair-secondary" onClick={duplicateProfile}><Copy size={14}/> Duplicate</button>
            <button className="button crosshair-secondary" onClick={() => { const reset = { ...activeProfile, preferences: { ...defaultPreferences }, updatedAt: new Date().toISOString() }; setData(old => ({ ...old, profiles: old.profiles.map(profile => profile.id === reset.id ? reset : profile) })); updatePreferences({ ...defaultPreferences }); setNotice("Profile reset to NORA defaults."); }}><RotateCcw size={14}/> Reset profile</button>
            <button className="button profile-delete" onClick={deleteProfile} disabled={data.profiles.length <= 1}><Trash2 size={14}/> Delete</button>
          </div>
          {data.profiles.length <= 1 && <p className="profile-help">Create another profile before deleting the only remaining one.</p>}
        </div>}
      </section>
    </div>

    {(notice || error) && <div className={`profile-feedback ${error ? "error" : ""}`} role="status">{error || notice}</div>}
    <div className="integrity-card"><div className="integrity-icon"><UserRound size={19}/></div><div className="integrity-copy"><strong>Local profile manager</strong><p>Profiles save NORA's local preferences only. They do not change Bloxd settings or game data.</p></div><div className="integrity-status">OFFLINE</div></div>
  </div>;
}
