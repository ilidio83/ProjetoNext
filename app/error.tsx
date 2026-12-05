"use client";

import TelaDeErro from "@/components/TelaDeErro";

// A rede de segurança do site inteiro: se a API cair (5xx) numa página
// sem error.tsx próprio (painel, empresas, entrar, cadastro), a pessoa vê
// esta tela com "Tentar de novo", e não a página de erro padrão do Next.
export default function Erro({ reset }: { error: Error; reset: () => void }) {
  return <TelaDeErro titulo="Não conseguimos carregar esta página" reset={reset} />;
}
