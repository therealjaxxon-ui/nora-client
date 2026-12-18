use tauri::{AppHandle, Emitter, Manager, WebviewUrl, WebviewWindowBuilder};
use tauri_plugin_global_shortcut::{Code, GlobalShortcutExt, Shortcut, ShortcutState};

#[tauri::command]
fn set_quick_menu_shortcut(app: AppHandle, shortcut: String) -> Result<(), String> {
    let shortcut = match shortcut.as_str() {
        "ShiftRight" => Shortcut::new(None, Code::ShiftRight),
        "F8" => Shortcut::new(None, Code::F8),
        "F9" => Shortcut::new(None, Code::F9),
        _ => return Err("Unsupported NORA quick-menu shortcut.".to_string()),
    };

    let manager = app.global_shortcut();
    manager
        .unregister_all()
        .map_err(|error| format!("Could not unregister the previous shortcut: {error}"))?;
    manager
        .register(shortcut)
        .map_err(|error| format!("Could not register the NORA quick-menu shortcut: {error}"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_store::Builder::default().build())
        .plugin(
            tauri_plugin_global_shortcut::Builder::new()
                .with_handler(|app, _shortcut, event| {
                    if event.state() != ShortcutState::Pressed {
                        return;
                    }

                    if let Some(window) = app.get_webview_window("nora-overlay") {
                        let is_visible = window.is_visible().unwrap_or(false);
                        if is_visible {
                            let _ = window.hide();
                        } else {
                            let _ = window.show();
                            let _ = window.set_focus();
                            let _ = window.emit("nora-overlay-refresh", ());
                        }
                    }
                })
                .build(),
        )
        .invoke_handler(tauri::generate_handler![set_quick_menu_shortcut])
        .setup(|app| {
            WebviewWindowBuilder::new(
                app,
                "nora-overlay",
                WebviewUrl::App("index.html?overlay=1".into()),
            )
            .title("NORA Quick Menu")
            .transparent(true)
            .decorations(false)
            .always_on_top(true)
            .skip_taskbar(true)
            .shadow(false)
            .visible(false)
            .fullscreen(true)
            .resizable(false)
            .build()?;

            let default_shortcut = Shortcut::new(None, Code::ShiftRight);
            if let Err(error) = app.global_shortcut().register(default_shortcut) {
                eprintln!("NORA could not register Right Shift globally: {error}");
            }

            Ok(())
        })
        .run(tauri::generate_context!())
        .expect("error while running NORA CLIENT");
}
