import { useEffect, useState } from "react";
import { Shell } from "./components/Shell";
import { Overview } from "./pages/Overview";
import { BloxdGame } from "./pages/BloxdGame";
import { GameLauncher, type GameMode } from "./pages/GameLauncher";
import { CrosshairStudio } from "./pages/CrosshairStudio";
import { Settings } from "./pages/Settings";
import { HUDStudio } from "./pages/HUDStudio";
import { Cosmetics } from "./pages/Cosmetics";
import { Profiles } from "./pages/Profiles";
import { Accounts } from "./pages/Accounts";
import {
  createBloxdAccount,
  readBloxdAccounts,
  writeBloxdAccounts,
  type BloxdAccount,
  type BloxdAccountData
} from "./lib/bloxdAccounts";
import { defaultPreferences, type Page, type Preferences } from "./types";
import { readPreferences, writePreferences } from "./lib/storage";

const fallbackAccount: BloxdAccount = {
  id: "default",
  name: "Default account",
  createdAt: new Date().toISOString(),
  lastUsedAt: new Date().toISOString()
};

export default function App() {
  const [page, setPage] = useState<Page>("launcher");
  const [selectedGame, setSelectedGame] = useState<{ mode: GameMode; route: string }>({
    mode: "bedwars",
    route: "/game/bedwars"
  });
  const [preferences, setPreferences] = useState<Preferences>(defaultPreferences);
  const [loaded, setLoaded] = useState(false);
  const [accountsLoaded, setAccountsLoaded] = useState(false);
  const [accountData, setAccountData] = useState<BloxdAccountData>({
    accounts: [fallbackAccount],
    activeAccountId: fallbackAccount.id
  });

  useEffect(() => {
    readPreferences().then(value => {
      setPreferences(value);
      setLoaded(true);
    });
    readBloxdAccounts().then(value => {
      setAccountData(value);
      setAccountsLoaded(true);
    }).catch(error => {
      console.warn("NORA account manager is using its default session.", error);
      setAccountsLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded) writePreferences(preferences);
  }, [preferences, loaded]);

  useEffect(() => {
    if (accountsLoaded) {
      writeBloxdAccounts(accountData).catch(error => {
        console.warn("Could not save Bloxd account labels.", error);
      });
    }
  }, [accountData, accountsLoaded]);

  useEffect(() => {
    document.documentElement.dataset.accent = preferences.accent;
    document.documentElement.dataset.compact = String(preferences.compactMode);
    document.documentElement.dataset.motion = String(preferences.animations);
  }, [preferences]);

  const activeAccount = accountData.accounts.find(account => account.id === accountData.activeAccountId)
    ?? accountData.accounts[0]
    ?? fallbackAccount;

  const launchGame = (mode: GameMode, route: string) => {
    setSelectedGame({ mode, route });
    setPage("bloxd");
  };

  const addAccount = (name: string) => {
    const account = createBloxdAccount(name);
    setAccountData(current => ({
      accounts: [...current.accounts, account],
      activeAccountId: account.id
    }));
  };

  const renameAccount = (id: string, name: string) => {
    setAccountData(current => ({
      ...current,
      accounts: current.accounts.map(account => account.id === id ? { ...account, name } : account)
    }));
  };

  const launchAccount = (account: BloxdAccount) => {
    setAccountData(current => ({
      ...current,
      activeAccountId: account.id,
      accounts: current.accounts.map(item => item.id === account.id
        ? { ...item, lastUsedAt: new Date().toISOString() }
        : item)
    }));
    setPage("bloxd");
  };

  return <Shell page={page} setPage={setPage} activeAccountName={activeAccount.name}>
    {page === "launcher" && <GameLauncher onLaunch={launchGame} onTool={setPage} accountName={activeAccount.name}/>}
    {page === "bloxd" && <BloxdGame key={`${selectedGame.route}:${activeAccount.id}`} path={selectedGame.route} mode={selectedGame.mode} accountId={activeAccount.id} accountName={activeAccount.name} onBack={() => setPage("launcher")}/>}
    {page === "accounts" && <Accounts accounts={accountData.accounts} activeAccountId={accountData.activeAccountId} onAdd={addAccount} onRename={renameAccount} onLaunch={launchAccount}/>}
    {page === "overview" && <Overview onNavigate={setPage}/>}
    {page === "crosshair" && <CrosshairStudio/>}
    {page === "hud" && <HUDStudio/>}
    {page === "cosmetics" && <Cosmetics/>}
    {page === "profiles" && <Profiles preferences={preferences} updatePreferences={setPreferences}/>}
    {page === "settings" && <Settings preferences={preferences} update={setPreferences}/>}
  </Shell>;
}
