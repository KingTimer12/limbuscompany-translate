import { useState, useEffect, useRef } from "react";
import { invoke } from "@tauri-apps/api/core";
import { listen } from "@tauri-apps/api/event";
import { open as openDialog } from "@tauri-apps/plugin-dialog";
import { openUrl } from "@tauri-apps/plugin-opener";
import { MainCard } from "src/components/MainCard";
import { InstallDialog } from "src/components/InstallDialog";
import "./styles/global.css";

function App() {
  const [searching, setSearching] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [foundPath, setFoundPath] = useState(null);
  const [customPath, setCustomPath] = useState("");

  const [phase, setPhase] = useState("path");
  const [progress, setProgress] = useState({ step: 0, total: 4, message: "" });
  const [installError, setInstallError] = useState(null);
  const unlistenRef = useRef(null);

  useEffect(() => {
    return () => { unlistenRef.current?.(); };
  }, []);

  async function handleFindPath() {
    setSearching(true);
    try {
      const path = await invoke("find_limbus_path");
      setFoundPath(path);
      setCustomPath(path);
    } catch {
      setFoundPath(null);
      setCustomPath("");
    } finally {
      setPhase("path");
      setDialogOpen(true);
      setSearching(false);
    }
  }

  async function handleBrowse() {
    const dir = await openDialog({ directory: true, title: "Selecione a pasta do Limbus Company" });
    if (dir) {
      setFoundPath(null);
      setCustomPath(dir);
    }
  }

  function handlePathChange(value) {
    setFoundPath(null);
    setCustomPath(value);
  }

  function handleClose() {
    if (phase === "installing") return;
    setDialogOpen(false);
    setPhase("path");
    setInstallError(null);
    setProgress({ step: 0, total: 4, message: "" });
  }

  async function handleInstall() {
    const dest = (foundPath ?? customPath).trim();
    if (!dest) return;

    setPhase("installing");
    setInstallError(null);
    setProgress({ step: 0, total: 4, message: "Iniciando..." });

    unlistenRef.current = await listen("install-progress", (event) => {
      setProgress(event.payload);
      if (event.payload.done) {
        setPhase("done");
        unlistenRef.current?.();
      }
    });

    try {
      await invoke("install_translation", { dest });
    } catch (err) {
      setInstallError(String(err));
      setPhase("error");
      unlistenRef.current?.();
    }
  }

  const canInstall = (foundPath ?? customPath).trim().length > 0;
  const pct = progress.total > 0 ? Math.round((progress.step / progress.total) * 100) : 0;

  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      <img
        src="/background.jpg"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "blur(4px) brightness(0.45) saturate(0.6)" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(6,2,2,0.25)_0%,rgba(4,1,1,0.72)_100%)]" />

      <MainCard
        searching={searching}
        onInstall={handleFindPath}
        onDiscord={() => openUrl("https://discord.gg/7j9eBVyFgS")}
        onGithub={() => openUrl("https://github.com/KingTimer12/limbuscompany-translate")}
      />

      <InstallDialog
        open={dialogOpen}
        phase={phase}
        progress={progress}
        pct={pct}
        foundPath={foundPath}
        customPath={customPath}
        canInstall={canInstall}
        installError={installError}
        onClose={handleClose}
        onPathChange={handlePathChange}
        onBrowse={handleBrowse}
        onInstall={handleInstall}
      />
    </main>
  );
}

export default App;
