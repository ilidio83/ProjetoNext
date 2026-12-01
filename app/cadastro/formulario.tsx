"use client";

import { useActionState } from "react";
import { cadastrar } from "./acoes";
import Campo from "@/components/ui/Campo";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import { ESTADO_INICIAL } from "@/lib/tipos";

export default function FormularioDeCadastro() {
  const [estado, despachar] = useActionState(cadastrar, ESTADO_INICIAL);

  return (
    <form key={JSON.stringify(estado.valores)} action={despachar} noValidate className="grid gap-4">
      <Campo
        rotulo="Nome"
        name="nome"
        autoComplete="name"
        required
        defaultValue={estado.valores.nome}
        erro={estado.erros.nome}
      />
      <Campo
        rotulo="E-mail"
        name="email"
        type="email"
        autoComplete="email"
        required
        defaultValue={estado.valores.email}
        erro={estado.erros.email}
      />
      {/* new-password: o navegador oferece uma senha forte. */}
      <Campo
        rotulo="Senha"
        name="senha"
        type="password"
        autoComplete="new-password"
        dica="De 8 a 72 caracteres. Não use uma senha que você usa em outro lugar."
        required
        erro={estado.erros.senha}
      />

      {estado.mensagem && Object.keys(estado.erros).length === 0 && (
        <p role="alert" className="text-erro">
          {estado.mensagem}
        </p>
      )}

      <div>
        <BotaoDeEnviar enviando="Criando conta…">Criar conta</BotaoDeEnviar>
      </div>
    </form>
  );
}
