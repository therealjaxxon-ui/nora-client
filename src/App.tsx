import { useEffect, useState } from "react";
import { Shell } from "./components/Shell";
import { Overview } from "./pages/Overview";
import { BloxdGame } from "./pages/BloxdGame";
import { CrosshairStudio } from "./pages/CrosshairStudio";
import { Settings } from "./pages/Settings";
import { HUDStudio } from "./pages/HUDStudio";
import { Cosmetics } from "./pages/Cosmetics";
import { Profiles } from "./pages/Profiles";
import { defaultPreferences, type Page, type Preferences } from "./types";
import { readPreferences, writePreferences } from "./lib/storage";

export default function App() {
  const [page, setPage] = useState<Page>("bloxd");
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    readPreferences().then(value => {
      setPreferences(value);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) writePreferences(preferences);
  }, [preferences, loaded]);

  useEffect(() => {
    document.documentElement.dataset.accent = preferences.accent;
    document.documentElement.dataset.compact = String(preferences.compactMode);
    document.documentElement.dataset.motion = String(preferences.animations);
  }, [preferences]);

  return <Shell page={page} setPage={setPage}>
    {page === "bloxd" && <BloxdGame/>}
    {page === "overview" && <Overview onNavigate={setPage}/>}
    {page === "crosshair" && <CrosshairStudio/>}
    {page === "hud" && <HUDStudio/>}
    {page === "cosmetics" && <Cosmetics/>}
    {page === "profiles" && <Profiles preferences={preferences} updatePreferences={setPreferences}/>}
    {page === "settings" && <Settings preferences={preferences} update={setPreferences}/>}
  </Shell>;
}
