"use client";

import TelaDeErro from "@/components/TelaDeErro";

// Pega a falha da API no mural (teste: ?falha=503 em listarVagas) e em
// qualquer subpágina de /vagas que não tenha o seu próprio error.tsx.
export default function ErroDasVagas({ reset }: { error: Error; reset: () => void }) {
  return <TelaDeErro titulo="Não conseguimos carregar as vagas" reset={reset} />;
}
