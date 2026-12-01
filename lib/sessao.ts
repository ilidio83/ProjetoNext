import "server-only";
import { cache } from "react";
import { auth } from "@/auth";
import { buscarPessoa } from "@/lib/api";
import type { Pessoa } from "@/lib/tipos";

// Quem está usando o site agora, ou null.
export type Quem = Pessoa;

// `cache` faz a página, o layout e a ação do mesmo pedido dividirem UMA
// ida à API. Chamar auth() deixa a rota dinâmica (ƒ): por isso só as telas
// que precisam saber quem é a pessoa chamam esta função.
export const usuarioAtual = cache(async (): Promise<Quem | null> => {
  const sessao = await auth();
  const id = sessao?.user?.id;
  if (!id) return null;
  return buscarPessoa(id);
});
