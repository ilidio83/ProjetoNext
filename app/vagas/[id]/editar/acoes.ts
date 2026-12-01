"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { EsquemaDaVaga } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { apagarVaga, buscarVaga, trocarVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarVaga } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

// O id chega pelo .bind() na página, não por um campo do formulário.
// Mesmo assim a ação confere o dono: .bind não é tranca.
export async function editarVaga(id: string, _estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);

  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);
  if (!vaga) {
    return { ok: false, erros: {}, valores, mensagem: "Esta vaga não existe mais." };
  }
  if (!podeEditarVaga(quem, vaga)) {
    return { ok: false, erros: {}, valores, mensagem: "Só quem publicou esta vaga pode editar." };
  }

  const analise = EsquemaDaVaga.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  // PUT troca a vaga inteira. A empresa continua a da vaga original.
  const resultado = await trocarVaga(vaga.id, { ...analise.data, empresaSlug: vaga.empresaSlug });
  if (!resultado.ok) {
    return { ok: false, erros: resultado.erros, valores, mensagem: resultado.mensagem };
  }

  updateTag("vagas");
  redirect(`/vagas/${vaga.id}`);
}

// O useActionState ainda passa (estadoAnterior, dados); apagar não usa nenhum.
export async function apagar(id: string): Promise<Estado> {
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);
  if (!vaga) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Esta vaga não existe mais." };
  }
  if (!podeEditarVaga(quem, vaga)) {
    return { ok: false, erros: {}, valores: {}, mensagem: "Só quem publicou esta vaga pode apagar." };
  }

  const resultado = await apagarVaga(vaga.id);
  if (!resultado.ok) {
    return { ok: false, erros: {}, valores: {}, mensagem: resultado.mensagem };
  }

  // A API apaga as candidaturas junto: as duas etiquetas mudaram.
  updateTag("vagas");
  updateTag("candidaturas");
  redirect("/painel");
}
