"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "./BotaoDeEnviar";
import { ESTADO_INICIAL, type Estado } from "@/lib/tipos";

// Apagar não tem volta, então pergunta antes. O `confirm` mora no
// navegador; quem confere se a pessoa PODE apagar é a ação no servidor.
export default function BotaoDeApagar({
  acao,
  pergunta,
  enviando = "Apagando…",
  children,
}: {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  pergunta: string;
  enviando?: string;
  children: React.ReactNode;
}) {
  const [estado, despachar] = useActionState(acao, ESTADO_INICIAL);

  return (
    <form
      action={despachar}
      onSubmit={(evento) => {
        if (!confirm(pergunta)) evento.preventDefault();
      }}
      className="grid gap-2"
    >
      <div>
        <BotaoDeEnviar variante="perigo" enviando={enviando}>
          {children}
        </BotaoDeEnviar>
      </div>
      {estado.mensagem && (
        <p role="alert" className="text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
