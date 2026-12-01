"use client";

import { useActionState } from "react";
import Campo from "@/components/ui/Campo";
import AreaDeTexto from "@/components/ui/AreaDeTexto";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL, type Empresa, type Estado } from "@/lib/tipos";

export default function FormularioDeEmpresa({
  acao,
  empresa,
}: {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  empresa: Empresa;
}) {
  const [estado, despachar] = useActionState(acao, ESTADO_INICIAL);

  // Depois de um envio (recusado ou salvo), vale o que a pessoa digitou.
  const enviado = Object.keys(estado.valores).length > 0;
  const valor = (campo: "nome" | "sobre" | "site") =>
    enviado ? (estado.valores[campo] ?? "") : empresa[campo];

  return (
    <form key={JSON.stringify(estado.valores)} action={despachar} noValidate className="grid gap-4">
      <Campo rotulo="Nome" name="nome" defaultValue={valor("nome")} erro={estado.erros.nome} required />
      <AreaDeTexto
        rotulo="Sobre"
        name="sobre"
        dica="De 40 a 600 caracteres."
        defaultValue={valor("sobre")}
        erro={estado.erros.sobre}
        required
      />
      <Campo
        rotulo="Site"
        name="site"
        type="url"
        dica="Endereço completo, com https://"
        defaultValue={valor("site")}
        erro={estado.erros.site}
        required
      />

      {/* role="status" anuncia o recado sem roubar o foco. */}
      <p role="status" className={estado.ok ? "text-sucesso" : "text-erro"}>
        {estado.mensagem ?? ""}
      </p>

      <div>
        <BotaoDeEnviar enviando="Salvando…">Salvar perfil</BotaoDeEnviar>
      </div>
    </form>
  );
}
