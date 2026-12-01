"use server";

import { updateTag } from "next/cache";
import { EsquemaDaEmpresa } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { buscarEmpresa, guardarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

// O slug vem pelo .bind(). A regra é conferida ANTES do safeParse: quem
// não pode editar nem chega a ter os dados lidos.
export async function salvarEmpresa(slug: string, _estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);

  const quem = await usuarioAtual();
  if (!podeEditarEmpresa(quem, slug)) {
    const empresa = await buscarEmpresa(slug);
    return {
      ok: false,
      erros: {},
      valores,
      mensagem: `Só quem fala pela ${empresa?.nome ?? slug} edita este perfil.`,
    };
  }

  const analise = EsquemaDaEmpresa.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  const resultado = await guardarEmpresa(slug, analise.data);
  if (!resultado.ok) {
    return { ok: false, erros: resultado.erros, valores, mensagem: resultado.mensagem };
  }

  // O nome da empresa aparece nas vagas também: as duas etiquetas mudam.
  updateTag("empresas");
  updateTag("vagas");

  // Sem redirect: a pessoa continua no formulário e lê o recado.
  return { ok: true, erros: {}, valores, mensagem: "Perfil salvo." };
}
