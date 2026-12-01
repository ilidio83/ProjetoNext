"use client";

import Botao from "./ui/Botao";

// O miolo dos error.tsx. Português de gente: nada de error.message na tela
// ("fetch failed" não ajuda ninguém e ainda assusta).
export default function TelaDeErro({ titulo, reset }: { titulo: string; reset: () => void }) {
  return (
    <div role="alert" className="grid gap-3 rounded-lg border border-erro bg-cartao p-6">
      <h1 className="mb-0">{titulo}</h1>
      <p className="text-suave">
        A conexão com a nossa fonte de dados falhou. Isso costuma ser momentâneo.
      </p>
      <div>
        <Botao onClick={() => reset()}>Tentar de novo</Botao>
      </div>
    </div>
  );
}
