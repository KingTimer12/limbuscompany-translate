use crate::utils::get_game_path;

pub mod install;
pub mod utils;

#[tauri::command]
fn find_limbus_path() -> Result<String, String> {
    get_game_path().map(|p| p.to_string_lossy().into_owned())
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_http::init())
        .plugin(tauri_plugin_opener::init())
        .invoke_handler(tauri::generate_handler![
            find_limbus_path,
            install::install_translation
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
