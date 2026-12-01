"use client";

import { useId, useState } from "react";
import Botao from "./ui/Botao";

// Fora do componente de propósito: é uma constante do arquivo.
const LIMITE = 180;

export default function DescricaoDaVaga({ texto }: { texto: string }) {
  const [aberta, setAberta] = useState(false);
  const id = useId();

  // Estado derivado: sai do texto e do estado. Nada disto vira useState.
  const cabeInteira = texto.length <= LIMITE;
  const visivel = aberta || cabeInteira ? texto : texto.slice(0, LIMITE) + "…";

  return (
    <div className="grid justify-items-start gap-3">
      <p id={id} className="whitespace-pre-line leading-relaxed">
        {visivel}
      </p>
      {!cabeInteira && (
        // aria-expanded diz ao leitor de tela "recolhido"/"expandido";
        // aria-controls aponta o parágrafo que muda. A seta gira pelo
        // mesmo atributo (group-aria-expanded), sem ternário de classe.
        <Botao
          variante="secundario"
          aria-expanded={aberta}
          aria-controls={id}
          onClick={() => setAberta(!aberta)}
          className="group"
        >
          {aberta ? "ver menos" : "ver mais"}
          <span
            aria-hidden="true"
            className="inline-block group-aria-expanded:rotate-180 motion-safe:transition-transform"
          >
            ▼
          </span>
        </Botao>
      )}
    </div>
  );
}
