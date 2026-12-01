"use client";

import { useId, useRef, useState } from "react";
import CardDeVaga from "./CardDeVaga";
import type { Vaga } from "@/lib/tipos";

const ABAS = [
  { chave: "sobre", rotulo: "Sobre" },
  { chave: "vagas", rotulo: "Vagas" },
] as const;
type Aba = (typeof ABAS)[number]["chave"];

// Abas no padrão WAI-ARIA: tablist/tab/tabpanel, setas movem a seleção e
// o foco, e só a aba escolhida entra na ordem do Tab (tabIndex 0).
export default function AbasDaEmpresa({
  empresa,
  vagas,
}: {
  empresa: { nome: string; sobre: string; site: string };
  vagas: Vaga[];
}) {
  // O estado é TEXTO, não booleano: uma terceira aba cabe sem refazer nada.
  const [aba, setAba] = useState<Aba>("sobre");
  const botoes = useRef<Record<string, HTMLButtonElement | null>>({});
  const base = useId();

  function mover(direcao: 1 | -1) {
    const atual = ABAS.findIndex((a) => a.chave === aba);
    const proxima = ABAS[(atual + direcao + ABAS.length) % ABAS.length].chave;
    setAba(proxima);
    botoes.current[proxima]?.focus();
  }

  return (
    <div className="grid gap-4">
      <div
        role="tablist"
        aria-label={`Sobre a ${empresa.nome}`}
        className="flex gap-1 border-b border-borda"
        onKeyDown={(evento) => {
          if (evento.key === "ArrowRight") mover(1);
          if (evento.key === "ArrowLeft") mover(-1);
        }}
      >
        {ABAS.map(({ chave, rotulo }) => (
          <button
            key={chave}
            ref={(el) => {
              botoes.current[chave] = el;
            }}
            type="button"
            role="tab"
            id={`${base}-aba-${chave}`}
            aria-selected={aba === chave}
            aria-controls={`${base}-painel-${chave}`}
            tabIndex={aba === chave ? 0 : -1}
            onClick={() => setAba(chave)}
            // O visual da aba escolhida sai do aria-selected, sem ternário.
            className="-mb-px cursor-pointer border-b-2 border-transparent px-4 py-2 text-suave font-medium hover:text-principal aria-selected:border-marca aria-selected:text-marca"
          >
            {rotulo}
            {chave === "vagas" && ` (${vagas.length})`}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`${base}-painel-${aba}`}
        aria-labelledby={`${base}-aba-${aba}`}
        tabIndex={0}
        className="rounded-lg border border-borda bg-cartao p-5"
      >
        {aba === "sobre" ? (
          <div className="grid gap-3">
            <p className="leading-relaxed">{empresa.sobre}</p>
            <a href={empresa.site} rel="noopener noreferrer" target="_blank">
              {empresa.site.replace(/^https?:\/\//, "")}
            </a>
          </div>
        ) : vagas.length === 0 ? (
          <p className="text-suave">Nenhuma vaga aberta agora.</p>
        ) : (
          <ul className="grid gap-3">
            {vagas.map((vaga) => (
              <CardDeVaga key={vaga.id} vaga={vaga} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
