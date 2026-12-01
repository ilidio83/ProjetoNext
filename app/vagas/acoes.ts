"use server";

import { updateTag } from "next/cache";
import { EsquemaDeArquivar } from "@/lib/esquemas";
import { arquivarVaga, buscarVaga, desarquivarVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeArquivar } from "@/lib/permissoes";

// O id vem num <input hidden>, e qualquer pessoa troca esse valor no
// DevTools. Por isso a ação busca a vaga DE VERDADE pelo id e confere o
// dono antes de gravar. O formulário diz qual vaga; quem decide é aqui.
async function vagaQueEuPossoMexer(dados: FormData) {
  const analise = EsquemaDeArquivar.safeParse({ id: dados.get("id") });
  if (!analise.success) return null;

  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(analise.data.id)]);
  if (!vaga || !podeArquivar(quem, vaga)) return null;
  return vaga;
}

// ─── FRENTE 4 ──────────────────────────────────────────────────────────
export async function arquivar(dados: FormData): Promise<void> {
  const vaga = await vagaQueEuPossoMexer(dados);
  if (!vaga) return;

  const resultado = await arquivarVaga(vaga.id);
  if (resultado.ok) updateTag("vagas");
}

// ─── FRENTE 1 ──────────────────────────────────────────────────────────
// A mesma guarda do arquivar: só quem publicou desfaz.
export async function desarquivar(dados: FormData): Promise<void> {
  const vaga = await vagaQueEuPossoMexer(dados);
  if (!vaga) return;

  const resultado = await desarquivarVaga(vaga.id);
  if (resultado.ok) updateTag("vagas");
}
