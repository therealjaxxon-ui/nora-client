import { useEffect, useState } from "react";
import { invoke, isTauri } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { Shell } from "./components/Shell";
import { QuickMenuOverlay } from "./components/QuickMenuOverlay";
import { Overview } from "./pages/Overview";
import { BloxdGame } from "./pages/BloxdGame";
import { GameLauncher, type GameMode } from "./pages/GameLauncher";
import { CrosshairStudio } from "./pages/CrosshairStudio";
import { Settings } from "./pages/Settings";
import { HUDStudio } from "./pages/HUDStudio";
import { Cosmetics } from "./pages/Cosmetics";
import { Profiles } from "./pages/Profiles";
import { Accounts } from "./pages/Accounts";
import { Modules } from "./pages/Modules";
import { createBloxdAccount, readBloxdAccounts, writeBloxdAccounts, type BloxdAccount, type BloxdAccountData } from "./lib/bloxdAccounts";
import { defaultModuleState, readModuleState, writeModuleState, type ModuleId, type ModuleState } from "./lib/moduleRegistry";
import { defaultPreferences, type Page, type Preferences } from "./types";
import { readPreferences, writePreferences } from "./lib/storage";

const fallbackAccount: BloxdAccount = {
  id: "default",
  name: "Default account",
  createdAt: new Date().toISOString(),
  lastUsedAt: new Date().toISOString()
};

const pageModules: Partial<Record<Page, ModuleId>> = {
  crosshair: "crosshair-studio",
  hud: "hud-studio",
  cosmetics: "cosmetics-preview",
  profiles: "local-profiles"
};

export default function App() {
  const isOverlayWindow = new URLSearchParams(window.location.search).get("overlay") === "1";
  return isOverlayWindow ? <QuickMenuOverlay /> : <MainApp />;
}

function MainApp() {
  const [page, setPage] = useState<Page>("launcher");
  const [selectedGame, setSelectedGame] = useState<{ mode: GameMode; route: string }>({ mode: "bedwars", route: "/game/bedwars" });
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [loaded, setLoaded] = useState(false);
  const [accountsLoaded, setAccountsLoaded] = useState(false);
  const [modulesLoaded, setModulesLoaded] = useState(false);
  const [moduleState, setModuleState] = useState<ModuleState>(defaultModuleState);
  const [accountData, setAccountData] = useState<BloxdAccountData>({ accounts: [fallbackAccount], activeAccountId: fallbackAccount.id });

  useEffect(() => {
    readPreferences().then(value => { setPreferences(value); setLoaded(true); });
    readBloxdAccounts().then(value => { setAccountData(value); setAccountsLoaded(true); }).catch(error => {
      console.warn("NORA account manager is using its default session.", error);
      setAccountsLoaded(true);
    });
    readModuleState().then(value => { setModuleState(value); setModulesLoaded(true); }).catch(error => {
      console.warn("NORA module manager is using default module settings.", error);
      setModulesLoaded(true);
    });
  }, []);

  useEffect(() => { if (loaded) writePreferences(preferences); }, [preferences, loaded]);
  useEffect(() => {
    if (accountsLoaded) writeBloxdAccounts(accountData).catch(error => console.warn("Could not save Bloxd account labels.", error));
  }, [accountData, accountsLoaded]);
  useEffect(() => {
    if (modulesLoaded) writeModuleState(moduleState).catch(error => console.warn("Could not save NORA module settings.", error));
  }, [moduleState, modulesLoaded]);

  useEffect(() => {
    if (loaded) {
      document.documentElement.dataset.accent = preferences.accent;
      document.documentElement.dataset.compact = String(preferences.compactMode);
      document.documentElement.dataset.motion = String(preferences.animations);
    }
  }, [preferences, loaded]);

  useEffect(() => {
    if (!loaded || !isTauri()) return;
    invoke("set_quick_menu_shortcut", { shortcut: preferences.quickMenuShortcut }).catch(error => {
      console.warn("NORA could not update its global quick-menu shortcut.", error);
    });
  }, [preferences.quickMenuShortcut, loaded]);

  useEffect(() => {
    if (!isTauri()) return;
    let unlisten: (() => void) | undefined;
    void listen<Page>("nora-navigate", event => setPage(event.payload))
      .then(dispose => { unlisten = dispose; })
      .catch(error => console.warn("NORA overlay navigation listener could not start.", error));
    return () => unlisten?.();
  }, []);

  useEffect(() => {
    if (!modulesLoaded) return;
    const moduleId = pageModules[page];
    if (moduleId && !moduleState[moduleId].enabled) setPage("modules");
  }, [page, moduleState, modulesLoaded]);

  const activeAccount = accountData.accounts.find(account => account.id === accountData.activeAccountId) ?? accountData.accounts[0] ?? fallbackAccount;
  const launchGame = (mode: GameMode, route: string) => { setSelectedGame({ mode, route }); setPage("bloxd"); };
  const addAccount = (name: string) => {
    const account = createBloxdAccount(name);
    setAccountData(current => ({ accounts: [...current.accounts, account], activeAccountId: account.id }));
  };
  const renameAccount = (id: string, name: string) => setAccountData(current => ({
    ...current,
    accounts: current.accounts.map(account => account.id === id ? { ...account, name } : account)
  }));
  const launchAccount = (account: BloxdAccount) => {
    setAccountData(current => ({
      ...current,
      activeAccountId: account.id,
      accounts: current.accounts.map(item => item.id === account.id ? { ...item, lastUsedAt: new Date().toISOString() } : item)
    }));
    setPage("bloxd");
  };

  return <Shell page={page} setPage={setPage} activeAccountName={activeAccount.name} moduleState={moduleState}>
    {page === "launcher" && <GameLauncher onLaunch={launchGame} onTool={setPage} accountName={activeAccount.name}/>}
    {page === "bloxd" && <BloxdGame key={`${selectedGame.route}:${activeAccount.id}`} path={selectedGame.route} mode={selectedGame.mode} accountId={activeAccount.id} accountName={activeAccount.name} onBack={() => setPage("launcher")}/>}
    {page === "accounts" && <Accounts accounts={accountData.accounts} activeAccountId={accountData.activeAccountId} onAdd={addAccount} onRename={renameAccount} onLaunch={launchAccount}/>}
    {page === "modules" && <Modules state={moduleState} onChange={setModuleState} loaded={modulesLoaded}/>}
    {page === "overview" && <Overview onNavigate={setPage}/>}
    {page === "crosshair" && moduleState["crosshair-studio"].enabled && <CrosshairStudio showGrid={moduleState["crosshair-studio"].settings.showGrid}/>}
    {page === "hud" && moduleState["hud-studio"].enabled && <HUDStudio snapToGrid={moduleState["hud-studio"].settings.snapToGrid}/>}
    {page === "cosmetics" && moduleState["cosmetics-preview"].enabled && <Cosmetics previewGlow={moduleState["cosmetics-preview"].settings.previewGlow}/>}
    {page === "profiles" && moduleState["local-profiles"].enabled && <Profiles preferences={preferences} updatePreferences={setPreferences} confirmDelete={moduleState["local-profiles"].settings.confirmDelete}/>}
    {page === "settings" && <Settings preferences={preferences} update={setPreferences}/>}
  </Shell>;
}
