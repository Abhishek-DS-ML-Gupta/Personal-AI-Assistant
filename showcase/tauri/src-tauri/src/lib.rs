//! Mobile entry point for Mortassistant (Android / iOS).

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    #[cfg(any(target_os = "android", target_os = "ios"))]
    {
        tauri::Builder::default()
            .plugin(tauri_plugin_dialog::init())
            .setup(|app| {
                tauri::WebviewWindowBuilder::new(
                    app,
                    "main",
                    tauri::WebviewUrl::App("panel/index.html".into()),
                )
                .build()?;
                Ok(())
            })
            .run(tauri::generate_context!())
            .expect("error while running Mortassistant");
    }
}
