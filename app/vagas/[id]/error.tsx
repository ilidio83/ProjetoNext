"use client"; // obrigatório: o React precisa deste arquivo no navegador
// para conseguir se recuperar do erro com reset().

import TelaDeErro from "@/components/TelaDeErro";

export default function ErroDaVaga({ reset }: { error: Error; reset: () => void }) {
  return <TelaDeErro titulo="Não conseguimos carregar esta vaga" reset={reset} />;
}
