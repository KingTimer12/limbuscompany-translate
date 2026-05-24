import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";
import { Dialog, DialogPortal } from "src/components/ui/dialog";
import { Button } from "src/components/ui/button";

const CINZEL = { fontFamily: "var(--font-cinzel)" };
const FELL = { fontFamily: "var(--font-fell)" };

const PRIMARY_STYLE = {
  background: "linear-gradient(180deg,#8B1C1C 0%,#671212 100%)",
  boxShadow: "0 4px 22px rgba(90,12,12,0.5), inset 0 1px 0 rgba(255,255,255,0.055)",
};
const PRIMARY_HOVER_STYLE = {
  background: "linear-gradient(180deg,#A82020 0%,#881818 100%)",
  boxShadow: "0 6px 30px rgba(140,18,18,0.6), inset 0 1px 0 rgba(255,255,255,0.08)",
};

const STEP_LABELS = [
  "Buscando última versão...",
  "Baixando tradução principal...",
  "Extraindo arquivos...",
  "Baixando caixas de diálogo...",
];

function Ornaments() {
  return (
    <>
      <span className="absolute top-[10px] left-[10px]  w-4 h-4 border-t border-l border-[#C4A53C]/45 pointer-events-none" />
      <span className="absolute top-[10px] right-[10px] w-4 h-4 border-t border-r border-[#C4A53C]/45 pointer-events-none" />
      <span className="absolute bottom-[10px] left-[10px]  w-4 h-4 border-b border-l border-[#C4A53C]/45 pointer-events-none" />
      <span className="absolute bottom-[10px] right-[10px] w-4 h-4 border-b border-r border-[#C4A53C]/45 pointer-events-none" />
    </>
  );
}

function Divider() {
  return (
    <div className="flex items-center gap-3 mb-5">
      <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#6e1212]/50" />
      <span className="text-[#6e1212]/70 text-[0.55rem] leading-none">✦</span>
      <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#6e1212]/50" />
    </div>
  );
}

function PathPhase({ foundPath, customPath, onPathChange, onBrowse }) {
  return (
    <div className="mb-6">
      <span className="text-[0.58rem] tracking-[0.12em] uppercase text-[rgba(185,140,105,0.4)] mb-2 block">
        Pasta de instalação
      </span>
      <div className="flex gap-2">
        <input
          value={foundPath ?? customPath}
          onChange={(e) => onPathChange(e.target.value)}
          placeholder="Ex: D:\SteamLibrary\steamapps\common\Limbus Company"
          className="flex-1 min-w-0 border border-[#6e1212]/30 bg-[#6e1212]/5 px-3 py-[0.6rem] text-[0.72rem] text-[rgba(205,168,138,0.8)] placeholder:text-[rgba(185,140,105,0.28)] outline-none focus:border-[#6e1212]/60 transition-colors duration-150 rounded-none"
          style={FELL}
        />
        <Button
          variant="ghost"
          onClick={onBrowse}
          style={CINZEL}
        >
          Procurar
        </Button>
      </div>
    </div>
  );
}

function InstallingPhase({ progress, pct }) {
  return (
    <div className="mb-6 flex flex-col gap-4">
      <div className="flex flex-col gap-[0.45rem]">
        {STEP_LABELS.map((label, i) => {
          const stepNum = i + 1;
          const active = progress.step === stepNum;
          const done = progress.step > stepNum;
          return (
            <div key={i} className="flex items-center gap-3">
              <span
                className={`shrink-0 w-5 h-5 rounded-full border flex items-center justify-center text-[0.55rem] transition-all duration-300 ${
                  done
                    ? "border-[#C4A53C]/60 bg-[#C4A53C]/10 text-[#C4A53C]"
                    : active
                    ? "border-[#8B1C1C]/80 bg-[#8B1C1C]/20 text-[#EDD9B8]"
                    : "border-[#6e1212]/20 text-[rgba(185,140,105,0.25)]"
                }`}
              >
                {done ? "✓" : stepNum}
              </span>
              <span
                className={`text-[0.68rem] tracking-[0.06em] transition-colors duration-300 ${
                  done
                    ? "text-[rgba(196,165,60,0.5)]"
                    : active
                    ? "text-[rgba(205,168,138,0.85)]"
                    : "text-[rgba(185,140,105,0.25)]"
                }`}
              >
                {label}
              </span>
            </div>
          );
        })}
      </div>
      <div className="h-[3px] w-full bg-[#6e1212]/15 overflow-hidden">
        <div
          className="h-full bg-[linear-gradient(90deg,#7A1414,#C4A53C)] transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
      <p className="text-[0.65rem] text-[rgba(205,168,138,0.55)] text-center tracking-[0.06em]">
        {progress.message}
      </p>
    </div>
  );
}

function DonePhase() {
  return (
    <div className="mb-6 flex flex-col items-center gap-3">
      <span className="text-[2rem] text-[#C4A53C]/70">✓</span>
      <p className="text-[0.78rem] text-[rgba(205,168,138,0.7)] text-center leading-relaxed" style={FELL}>
        A tradução foi instalada com sucesso. Reinicie o Limbus Company para aplicar as alterações.
      </p>
    </div>
  );
}

function ErrorPhase({ error }) {
  return (
    <div className="mb-6 flex flex-col gap-3">
      <p className="text-[0.68rem] text-[rgba(210,80,80,0.8)] text-center leading-relaxed">
        {error}
      </p>
    </div>
  );
}

export function InstallDialog({
  open,
  phase,
  progress,
  pct,
  foundPath,
  customPath,
  canInstall,
  installError,
  onClose,
  onPathChange,
  onBrowse,
  onInstall,
}) {
  const title =
    phase === "done" ? "Instalação Concluída" : phase === "error" ? "Erro na Instalação" : "Instalar Tradução";

  const subtitle =
    phase === "path"
      ? foundPath !== null
        ? "Jogo encontrado automaticamente"
        : "Jogo não encontrado — informe o caminho"
      : phase === "installing"
      ? `Passo ${progress.step} de ${progress.total}`
      : phase === "done"
      ? "Todos os arquivos instalados com sucesso"
      : "Verifique o erro abaixo";

  return (
    <Dialog open={open} onOpenChange={(o) => { if (!o) onClose(); }}>
      <DialogPortal>
        <DialogPrimitive.Backdrop className="fixed inset-0 z-50 bg-black/75 duration-100 data-open:animate-in data-open:fade-in-0 data-closed:animate-out data-closed:fade-out-0" />
        <DialogPrimitive.Popup
          aria-label="Instalação"
          className="fixed top-1/2 left-1/2 z-50 -translate-x-1/2 -translate-y-1/2 w-[480px] max-w-[90vw] overflow-hidden border border-[#6e1212]/50 bg-[linear-gradient(160deg,rgba(13,5,5,0.98)_0%,rgba(7,2,2,0.99)_100%)] outline-none duration-100 data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95"
          style={{ boxShadow: "0 0 0 1px rgba(170,130,35,0.07), 0 0 70px rgba(110,18,18,0.18), 0 35px 90px rgba(0,0,0,0.92)" }}
        >
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-[linear-gradient(90deg,transparent_0%,#7A1414_20%,#C4A53C_50%,#7A1414_80%,transparent_100%)]" />
          <Ornaments />

          <div className="px-8 pt-8 pb-7">
            <div className="flex flex-col items-center gap-1 mb-5">
              <h2 className="text-base font-semibold tracking-[0.18em] uppercase text-[#C4A53C]" style={CINZEL}>
                {title}
              </h2>
              <p className="text-[0.63rem] tracking-[0.13em] uppercase text-[rgba(185,140,105,0.4)]">
                {subtitle}
              </p>
            </div>

            <Divider />

            {phase === "path" && (
              <PathPhase
                foundPath={foundPath}
                customPath={customPath}
                onPathChange={onPathChange}
                onBrowse={onBrowse}
              />
            )}
            {phase === "installing" && <InstallingPhase progress={progress} pct={pct} />}
            {phase === "done" && <DonePhase />}
            {phase === "error" && <ErrorPhase error={installError} />}

            <div className="flex gap-[0.6rem]">
              {(phase === "path" || phase === "error") && (
                <Button variant="ghost" size="sm" onClick={onClose} style={CINZEL}>
                  Cancelar
                </Button>
              )}
              {phase === "path" && (
                <Button
                  size="sm"
                  onClick={onInstall}
                  disabled={!canInstall}
                  style={PRIMARY_STYLE}
                  onMouseEnter={(e) => {
                    if (!canInstall) return;
                    Object.assign(e.currentTarget.style, PRIMARY_HOVER_STYLE);
                  }}
                  onMouseLeave={(e) => {
                    Object.assign(e.currentTarget.style, PRIMARY_STYLE);
                  }}
                >
                  Instalar
                </Button>
              )}
              {phase === "done" && (
                <Button
                  size="sm"
                  onClick={onClose}
                  style={PRIMARY_STYLE}
                  onMouseEnter={(e) => { Object.assign(e.currentTarget.style, PRIMARY_HOVER_STYLE); }}
                  onMouseLeave={(e) => { Object.assign(e.currentTarget.style, PRIMARY_STYLE); }}
                >
                  Fechar
                </Button>
              )}
            </div>
          </div>
        </DialogPrimitive.Popup>
      </DialogPortal>
    </Dialog>
  );
}
