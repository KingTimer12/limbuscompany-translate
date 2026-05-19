import "./styles/global.css";

const ghostBtn =
  "flex-1 font-cinzel tracking-[0.1em] uppercase cursor-pointer rounded-none " +
  "flex items-center justify-center transition-all duration-200 " +
  "py-2 px-5 bg-transparent text-[rgba(185,148,88,0.5)] text-[0.63rem] " +
  "border border-[#6e1212]/20 hover:bg-[#6e1212]/10 hover:text-[rgba(196,165,60,0.72)] " +
  "hover:border-[#6e1212]/40";

function App() {
  return (
    <main className="relative w-screen h-screen overflow-hidden bg-black">
      {/* Background */}
      <img
        src="/background.jpg"
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
        style={{ filter: "blur(4px) brightness(0.45) saturate(0.6)" }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_40%,rgba(6,2,2,0.25)_0%,rgba(4,1,1,0.72)_100%)]" />

      {/* Card */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-[560px] max-w-[92vw]">
        <div
          className="relative overflow-hidden px-10 pt-9 pb-8 border border-[#6e1212]/50 bg-[linear-gradient(160deg,rgba(13,5,5,0.97)_0%,rgba(7,2,2,0.99)_100%)]"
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

          {/* Header */}
          <header className="flex flex-col items-center gap-[0.6rem] mb-5">
            {/* Logo with pulsing ring */}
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
              style={{ fontFamily: "var(--font-cinzel)", textShadow: "0 0 45px rgba(196,165,60,0.22)" }}
            >
              CLT District
            </h1>
            <p className="text-[0.68rem] tracking-[0.15em] uppercase text-[rgba(185,140,105,0.42)] m-0">
              Instalador para tradução de Limbus Company
            </p>
          </header>

          {/* Divider */}
          <div className="flex items-center gap-3 mb-5">
            <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#6e1212]/50" />
            <span className="text-[#6e1212]/70 text-[0.55rem] leading-none">✦</span>
            <span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#6e1212]/50" />
          </div>

          {/* Content */}
          <section className="mb-5">
            <p
              className="text-[0.875rem] leading-[1.8] text-[rgba(205,168,138,0.68)] text-center m-0"
              style={{ fontFamily: "var(--font-fell)" }}
            >
              Somos uma equipe de tradução feita por fãs excêntricos, unidos pelo amor
              às nossas obras favoritas e pela missão de derrubar a barreira do idioma.
              Esta tradução foi feita com carinho para que mais pessoas possam desfrutar
              de Limbus Company em nosso belíssimo português.
            </p>
          </section>

          {/* Credits */}
          <div className="flex justify-center mb-6 border border-[#6e1212]/20 bg-[#6e1212]/5">
            <div className="flex flex-col items-center gap-[0.15rem] px-7 py-[0.6rem]">
              <span className="text-[0.58rem] tracking-[0.13em] uppercase text-[rgba(185,140,105,0.35)]">
                Tradução principal
              </span>
              <span
                className="text-[0.73rem] tracking-[0.04em] text-[rgba(196,165,60,0.62)]"
                style={{ fontFamily: "var(--font-cinzel)" }}
              >
                CLT District
              </span>
            </div>
            <div className="flex flex-col items-center gap-[0.15rem] px-7 py-[0.6rem] border-l border-[#6e1212]/20">
              <span className="text-[0.58rem] tracking-[0.13em] uppercase text-[rgba(185,140,105,0.35)]">
                Caixas de diálogo
              </span>
              <span
                className="text-[0.73rem] tracking-[0.04em] text-[rgba(196,165,60,0.62)]"
                style={{ fontFamily: "var(--font-cinzel)" }}
              >
                Matheus Barbedo
              </span>
            </div>
          </div>

          {/* Footer */}
          <footer className="flex flex-col gap-[0.6rem]">
            <button
              className="w-full py-[0.8rem] px-8 tracking-[0.1em] uppercase cursor-pointer rounded-none flex items-center justify-center transition-all duration-200 text-[#EDD9B8] text-[0.82rem] font-semibold border border-[#C4A53C]/15 hover:-translate-y-px active:translate-y-0"
              style={{
                fontFamily: "var(--font-cinzel)",
                background: "linear-gradient(180deg,#8B1C1C 0%,#671212 100%)",
                boxShadow: "0 4px 22px rgba(90,12,12,0.5), inset 0 1px 0 rgba(255,255,255,0.055)",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "linear-gradient(180deg,#A82020 0%,#881818 100%)";
                e.currentTarget.style.boxShadow = "0 6px 30px rgba(140,18,18,0.6), inset 0 1px 0 rgba(255,255,255,0.08)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "linear-gradient(180deg,#8B1C1C 0%,#671212 100%)";
                e.currentTarget.style.boxShadow = "0 4px 22px rgba(90,12,12,0.5), inset 0 1px 0 rgba(255,255,255,0.055)";
              }}
            >
              Instalar Tradução
            </button>
            <div className="flex gap-[0.6rem]">
              <button className={ghostBtn} style={{ fontFamily: "var(--font-cinzel)" }}>Discord</button>
              <button className={ghostBtn} style={{ fontFamily: "var(--font-cinzel)" }}>Github</button>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}

export default App;
