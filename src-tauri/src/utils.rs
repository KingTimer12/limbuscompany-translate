use std::path::PathBuf;

const LIMBUS_COMPANY_ID: u32 = 1973530;

pub fn get_game_path() -> Result<PathBuf, String> {
    let client = steamlocate::locate().map_err(|_| "Steam não foi localizada.".to_string())?;
    match client
        .find_app(LIMBUS_COMPANY_ID)
        .map_err(|_| "Limbus Company não foi localizada.".to_string())?
    {
        Some((app, lib)) => Ok(lib.resolve_app_dir(&app)),
        None => Err("Limbus Company não foi localizada.".to_string()),
    }
}