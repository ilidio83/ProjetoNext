"use server";

import { updateTag } from "next/cache";
import { EsquemaDaCandidatura } from "@/lib/esquemas";
import { porCampo } from "@/lib/formulario";
import { guardarCandidatura } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeCandidatar } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

export async function enviarCandidatura(_estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const habilidades = dados.getAll("habilidades").map(String);
  // Os checkboxes marcados voltam, para o formulário não esquecer nada.
  const valores = { habilidades: habilidades.join("|") };

  // 1. Quem pode. A página da vaga é estática (●) e não sabe quem está
  // olhando: quem descobre é esta ação.
  const quem = await usuarioAtual();
  if (!quem) {
    return { ok: false, erros: {}, valores, mensagem: "Entre na sua conta para se candidatar." };
  }
  if (!podeCandidatar(quem)) {
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: "Contas de empresa não se candidatam. Entre com uma conta de candidata.",
    };
  }

  // 2. O que chegou. getAll: vários checkboxes com o mesmo name.
  const analise = EsquemaDaCandidatura.safeParse({ vagaId: dados.get("vagaId"), habilidades });
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  // 3. Nome e e-mail saem da conta, não do formulário. Vaga que não existe
  // (404), arquivada ou candidatura repetida (409): a API recusa.
  const resultado = await guardarCandidatura(analise.data.vagaId, {
    nome: quem.nome,
    email: quem.email,
    habilidades: analise.data.habilidades,
    pessoaId: quem.id,
  });
  if (!resultado.ok) {
    return { ok: false, erros: {}, valores, mensagem: resultado.mensagem };
  }

  updateTag("candidaturas");
  return { ok: true, erros: {}, valores: {}, mensagem: "Candidatura enviada!" };
}
