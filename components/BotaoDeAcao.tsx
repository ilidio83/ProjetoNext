"use client";

import { useActionState } from "react";
import BotaoDeEnviar from "./BotaoDeEnviar";
import type { Variante } from "./ui/Botao";
import { ESTADO_INICIAL, type Estado } from "@/lib/tipos";

// Um botão que dispara uma Server Action sobre UMA vaga (arquivar,
// desarquivar). Mostra "Arquivando…" enquanto espera e a recusa da ação
// embaixo, para nenhum clique falhar em silêncio.
export default function BotaoDeAcao({
  acao,
  id,
  enviando,
  variante = "secundario",
  children,
}: {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  id: string;
  enviando: string;
  variante?: Variante;
  children: React.ReactNode;
}) {
  const [estado, despachar] = useActionState(acao, ESTADO_INICIAL);

  return (
    <form action={despachar} className="grid gap-2">
      <input type="hidden" name="id" value={id} />
      <div>
        <BotaoDeEnviar variante={variante} enviando={enviando}>
          {children}
        </BotaoDeEnviar>
      </div>
      {estado.mensagem && !estado.ok && (
        <p role="alert" className="text-sm text-erro">
          {estado.mensagem}
        </p>
      )}
    </form>
  );
}
