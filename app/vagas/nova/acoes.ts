"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { guardarVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podePublicar } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

export async function criarVaga(_estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);

  // 1. Quem pode. A regra vem ANTES de olhar os dados.
  const quem = await usuarioAtual();
  if (!podePublicar(quem)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Só quem publica por uma empresa pode abrir vaga aqui.",
    };
  }

  // 2. O que chegou. Object.fromEntries: checkbox desmarcado não vem.
  const analise = EsquemaDaVaga.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  // 3. A empresa e o dono saem da sessão, nunca do formulário.
  const resultado = await guardarVaga(
    { ...analise.data, empresaSlug: quem.empresaSlug },
    quem.id,
  );
  if (!resultado.ok) {
    return { ok: false, erros: resultado.erros, valores, mensagem: resultado.mensagem };
  }

  // 4. Avisa o cache e leva para a vaga nova. redirect fica FORA de try.
  updateTag("vagas");
  redirect(`/vagas/${resultado.dado.id}`);
}
