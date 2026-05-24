import { Button } from "src/components/ui/button";
import { Spinner } from "src/components/ui/spinner";
import { Card, CardHeader, CardContent, CardFooter } from "src/components/ui/card";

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

export function MainCard({ searching, onInstall, onDiscord, onGithub }) {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[560px] max-w-[92vw]">
      <Card
        className="relative overflow-hidden px-10 pt-9 pb-0 gap-0 rounded-none border border-[#6e1212]/50 bg-[linear-gradient(160deg,rgba(13,5,5,0.97)_0%,rgba(7,2,2,0.99)_100%)] text-inherit ring-0"
        style={{
          boxShadow:
            "0 0 0 1px rgba(170,130,35,0.07), 0 0 70px rgba(110,18,18,0.14), 0 35px 90px rgba(0,0,0,0.88)",
        }}
      >
        {/* Top accent bar */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[linear-gradient(90deg,transparent_0%,#7A1414_20%,#C4A53C_50%,#7A1414_80%,transparent_100%)]" />
        {/* Corner ornaments */}
        <span className="absolute top-[10px] left-[10px]  w-4 h-4 border-t border-l border-[#C4A53C]/45 pointer-events-none" />
        <span className="absolute top-[10px] right-[10px] w-4 h-4 border-t border-r border-[#C4A53C]/45 pointer-events-none" />
        <span className="absolute bottom-[10px] left-[10px]  w-4 h-4 border-b border-l border-[#C4A53C]/45 pointer-events-none" />
        <span className="absolute bottom-[10px] right-[10px] w-4 h-4 border-b border-r border-[#C4A53C]/45 pointer-events-none" />

        <CardHeader className="flex flex-col items-center gap-[0.6rem] px-0 pb-5 rounded-none">
          <div className="relative w-[90px] h-[90px] mb-1">
            <span className="absolute -inset-[10px] rounded-full border border-[#C4A53C]/10 pointer-events-none" />
            <span className="absolute -inset-[5px] rounded-full border border-[#8B1C1C]/65 animate-lb-pulse pointer-events-none" />
            <img
              src="/logo.png"
              alt="CLT District"
              className="w-full h-full rounded-full object-cover border border-[#8B1C1C]/40"
            />
          </div>
          <h1
            className="text-2xl font-bold tracking-[0.22em] uppercase text-[#C4A53C] m-0 leading-tight"
            style={{ ...CINZEL, textShadow: "0 0 45px rgba(196,165,60,0.22)" }}
          >
            CLT District
          </h1>
          <p className="text-[0.68rem] tracking-[0.15em] uppercase text-[rgba(185,140,105,0.42)] m-0">
            Instalador para tradução de Limbus Company
          </p>

          {/* Divider */}
          <div className="flex items-center gap-3 w-full mt-1">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#6e1212]/50" />
            <span className="text-[#6e1212]/70 text-[0.55rem] leading-none">✦</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#6e1212]/50" />
          </div>
        </CardHeader>

        <CardContent className="px-0 pb-5">
          <p
            className="text-[0.875rem] leading-[1.8] text-[rgba(205,168,138,0.68)] text-center m-0 mb-5"
            style={FELL}
          >
            Somos uma equipe de tradução feita por fãs excêntricos, unidos pelo amor
            às nossas obras favoritas e pela missão de derrubar a barreira do idioma.
            Esta tradução foi feita com carinho para que mais pessoas possam desfrutar
            de Limbus Company em nosso belíssimo português.
          </p>

          <div className="flex justify-center border border-[#6e1212]/20 bg-[#6e1212]/5">
            <div className="flex flex-col items-center gap-[0.15rem] px-7 py-[0.6rem]">
              <span className="text-[0.58rem] tracking-[0.13em] uppercase text-[rgba(185,140,105,0.35)]">
                Tradução principal
              </span>
              <span className="text-[0.73rem] tracking-[0.04em] text-[rgba(196,165,60,0.62)]" style={CINZEL}>
                CLT District
              </span>
            </div>
            <div className="flex flex-col items-center gap-[0.15rem] px-7 py-[0.6rem] border-l border-[#6e1212]/20">
              <span className="text-[0.58rem] tracking-[0.13em] uppercase text-[rgba(185,140,105,0.35)]">
                Caixas de diálogo
              </span>
              <span className="text-[0.73rem] tracking-[0.04em] text-[rgba(196,165,60,0.62)]" style={CINZEL}>
                Matheus Barbedo
              </span>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex flex-col gap-[0.6rem] px-0 pb-8 bg-transparent border-0 rounded-none">
          <Button
            size="lg"
            onClick={onInstall}
            disabled={searching}
            style={PRIMARY_STYLE}
            onMouseEnter={(e) => {
              if (searching) return;
              Object.assign(e.currentTarget.style, PRIMARY_HOVER_STYLE);
            }}
            onMouseLeave={(e) => {
              Object.assign(e.currentTarget.style, PRIMARY_STYLE);
            }}
          >
            {searching ? <><Spinner className="mr-2" /> Procurando...</> : "Instalar Tradução"}
          </Button>
          <div className="flex gap-[0.6rem] w-full">
            <Button variant="ghost" size="sm" onClick={onDiscord} style={CINZEL}>Discord</Button>
            <Button variant="ghost" size="sm" onClick={onGithub} style={CINZEL}>Github</Button>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
