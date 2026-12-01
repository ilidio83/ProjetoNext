"use client";

import { useActionState } from "react";
import { useSearchParams } from "next/navigation";
import { entrar } from "./acoes";
import Campo from "@/components/ui/Campo";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeEntrar() {
  // Para onde voltar depois de entrar (o proxy.ts manda ?de=/painel).
  const de = useSearchParams().get("de");
  const [estado, despachar] = useActionState(entrar, ESTADO_INICIAL);

  return (
    <form action={despachar} className="grid gap-4">
      <input type="hidden" name="de" value={de ?? ""} />
      <Campo
        rotulo="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={estado.valores.email}
      />
      <Campo rotulo="Senha" name="senha" type="password" autoComplete="current-password" required />

      {estado.mensagem && (
        <p role="alert" className="text-erro">
          {estado.mensagem}
        </p>
      )}

      <div>
        <BotaoDeEnviar enviando="Entrando…">Entrar</BotaoDeEnviar>
      </div>
    </form>
  );
}
