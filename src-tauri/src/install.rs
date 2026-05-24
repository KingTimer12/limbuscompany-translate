use futures::future::join_all;
use serde::{Deserialize, Serialize};
use std::io::Cursor;
use std::path::PathBuf;
use tauri::{AppHandle, Emitter};
use tauri_plugin_http::reqwest;

#[derive(Serialize, Clone)]
pub struct Progress {
    pub step: u8,
    pub total: u8,
    pub message: String,
    pub done: bool,
}

#[derive(Deserialize)]
struct GithubFile {
    name: String,
    download_url: Option<String>,
    #[serde(rename = "type")]
    kind: String,
}

fn emit(app: &AppHandle, step: u8, message: &str, done: bool) {
    let _ = app.emit(
        "install-progress",
        Progress {
            step,
            total: 4,
            message: message.to_string(),
            done,
        },
    );
}

async fn get_json<T: serde::de::DeserializeOwned>(
    client: &reqwest::Client,
    url: &str,
) -> Result<T, String> {
    let text = client
        .get(url)
        .send()
        .await
        .map_err(|e| e.to_string())?
        .text()
        .await
        .map_err(|e| e.to_string())?;
    serde_json::from_str(&text).map_err(|e| e.to_string())
}

#[tauri::command]
pub async fn install_translation(app: AppHandle, dest: String) -> Result<(), String> {
    let dest = PathBuf::from(&dest).join("LimbusCompany_Data");

    let client = reqwest::Client::builder()
        .user_agent("limbus-installer")
        .build()
        .map_err(|e| e.to_string())?;

    emit(&app, 1, "Buscando última versão...", false);
    let release: serde_json::Value = get_json(
        &client,
        "https://api.github.com/repos/Eike-Felipe/CLT-District_Limbus-Brasil/releases/latest",
    )
    .await?;

    let zip_url = release["assets"]
        .as_array()
        .and_then(|a| a.first())
        .and_then(|a| a["browser_download_url"].as_str())
        .ok_or("Asset não encontrado na release")?
        .to_string();

    emit(&app, 2, "Baixando tradução principal...", false);
    let bytes = client
        .get(&zip_url)
        .send()
        .await
        .map_err(|e| e.to_string())?
        .bytes()
        .await
        .map_err(|e| e.to_string())?;

    emit(&app, 3, "Extraindo arquivos...", false);
    let mut archive = zip::ZipArchive::new(Cursor::new(bytes)).map_err(|e| e.to_string())?;
    for i in 0..archive.len() {
        let mut file = archive.by_index(i).map_err(|e| e.to_string())?;
        let out_path = dest.join(file.name());
        if file.is_dir() {
            std::fs::create_dir_all(&out_path).map_err(|e| e.to_string())?;
        } else {
            if let Some(p) = out_path.parent() {
                std::fs::create_dir_all(p).map_err(|e| e.to_string())?;
            }
            let mut out = std::fs::File::create(&out_path).map_err(|e| e.to_string())?;
            std::io::copy(&mut file, &mut out).map_err(|e| e.to_string())?;
        }
    }

    let dialogue_dest = dest.join("Lang").join("pt-BR");
    emit(&app, 4, "Baixando caixas de diálogo...", false);
    std::fs::create_dir_all(&dialogue_dest).map_err(|e| e.to_string())?;

    let files: Vec<GithubFile> = get_json(
        &client,
        "https://api.github.com/repos/MatheusBarbedo/LimbusDialogueBoxes_pt-br/contents/traduzido",
    )
    .await?;

    let tasks: Vec<_> = files
        .into_iter()
        .filter(|f| f.kind == "file")
        .filter_map(|f| f.download_url.map(|url| (f.name, url)))
        .map(|(name, url)| {
            let client = client.clone();
            let path = dialogue_dest.join(&name);
            async move {
                let bytes = client
                    .get(&url)
                    .send()
                    .await
                    .map_err(|e| e.to_string())?
                    .bytes()
                    .await
                    .map_err(|e| e.to_string())?;
                std::fs::write(&path, &bytes).map_err(|e| e.to_string())?;
                Ok::<_, String>(())
            }
        })
        .collect();

    for r in join_all(tasks).await {
        r?;
    }

    emit(&app, 4, "Instalação concluída!", true);
    Ok(())
}
