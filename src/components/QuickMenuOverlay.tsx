import { useEffect, useState } from "react";
import { emit, listen } from "@tauri-apps/api/event";
import { getCurrentWindow } from "@tauri-apps/api/window";
import { QuickMenu } from "./QuickMenu";
import { defaultModuleState, readModuleState, type ModuleState } from "../lib/moduleRegistry";
import { defaultPreferences, type Page, type QuickMenuShortcut } from "../types";
import { readPreferences } from "../lib/storage";

export function QuickMenuOverlay() {
  const [moduleState, setModuleState] = useState<ModuleState>(defaultModuleState);
  const [shortcut, setShortcut] = useState<QuickMenuShortcut>(defaultPreferences.quickMenuShortcut);

  useEffect(() => {
    document.documentElement.style.background = "transparent";
    document.body.style.background = "transparent";
    document.body.style.minWidth = "0";

    const refresh = () => {
      void Promise.all([readModuleState(), readPreferences()])
        .then(([modules, preferences]) => {
          setModuleState(modules);
          setShortcut(preferences.quickMenuShortcut);
        })
        .catch(error => console.warn("NORA overlay could not refresh saved preferences.", error));
    };

    refresh();
    let unlisten: (() => void) | undefined;
    void listen("nora-overlay-refresh", refresh)
      .then(dispose => { unlisten = dispose; })
      .catch(error => console.warn("NORA overlay refresh listener could not start.", error));

    return () => unlisten?.();
  }, []);

  const close = () => {
    void getCurrentWindow().hide().catch(error => console.warn("NORA overlay could not hide.", error));
  };

  const navigate = (page: Page) => {
    void emit("nora-navigate", page).then(close).catch(error => {
      console.warn("NORA could not navigate from its overlay.", error);
      close();
    });
  };

  return <div className="nora-overlay-root">
    <QuickMenu open onClose={close} onNavigate={navigate} moduleState={moduleState} shortcut={shortcut} overlayMode/>
  </div>;
}
