"use server";

import { updateTag } from "next/cache";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { arquivarVaga, buscarVaga, desarquivarVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeArquivar } from "@/lib/permissoes";
import type { Estado, Vaga } from "@/lib/tipos";

const VAZIO = { erros: {}, valores: {} };

// O id vem num <input hidden>, e qualquer pessoa troca esse valor no
// DevTools. Por isso a ação busca a vaga DE VERDADE pelo id e confere o
// dono antes de gravar. O formulário diz qual vaga; quem decide é aqui.
async function vagaQueEuPossoMexer(dados: FormData): Promise<Vaga | string> {
  const analise = EsquemaDeArquivar.safeParse({ id: dados.get("id") });
  if (!analise.success) return "Vaga não informada.";

  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(analise.data.id)]);
  if (!vaga) return "Esta vaga não existe mais.";
  if (!podeArquivar(quem, vaga)) return "Só quem publicou esta vaga pode arquivar ou desarquivar.";
  return vaga;
}

// ─── FRENTE 4 ──────────────────────────────────────────────────────────
export async function arquivar(_estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const vaga = await vagaQueEuPossoMexer(dados);
  if (typeof vaga === "string") return { ok: false, ...VAZIO, mensagem: vaga };

  const resultado = await arquivarVaga(vaga.id);
  if (!resultado.ok) return { ok: false, ...VAZIO, mensagem: resultado.mensagem };

  updateTag("vagas");
  return { ok: true, ...VAZIO };
}

// ─── FRENTE 1 ──────────────────────────────────────────────────────────
// A mesma guarda do arquivar: só quem publicou desfaz.
export async function desarquivar(_estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const vaga = await vagaQueEuPossoMexer(dados);
  if (typeof vaga === "string") return { ok: false, ...VAZIO, mensagem: vaga };

  const resultado = await desarquivarVaga(vaga.id);
  if (!resultado.ok) return { ok: false, ...VAZIO, mensagem: resultado.mensagem };

  updateTag("vagas");
  return { ok: true, ...VAZIO };
}
