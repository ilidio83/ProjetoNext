"use server";

import { updateTag } from "next/cache";
import { signOut } from "@/auth";
import { apagarCandidatura, apagarPessoa, buscarCandidatura } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeDesistir } from "@/lib/permissoes";
import type { Estado } from "@/lib/tipos";

const VAZIO = { erros: {}, valores: {} };

// ─── FRENTE 3: apagar a minha conta ────────────────────────────────────
// Nenhum id no formulário: a conta apagada é SEMPRE a de quem está logado.
export async function apagarConta(): Promise<Estado> {
  const quem = await usuarioAtual();
  if (!quem) return { ok: false, ...VAZIO, mensagem: "Entre para apagar a sua conta." };

  const resultado = await apagarPessoa(quem.id);
  if (!resultado.ok) {
    // 409: quem publicou vagas precisa apagá-las antes.
    return { ok: false, ...VAZIO, mensagem: resultado.mensagem };
  }

  updateTag("candidaturas");
  // Por último: signOut redireciona (lança), nada depois dele roda.
  await signOut({ redirectTo: "/" });
  return { ok: true, ...VAZIO };
}

// ─── FRENTE 4: desistir de uma candidatura ─────────────────────────────
export async function desistir(id: string): Promise<Estado> {
  const [quem, candidatura] = await Promise.all([usuarioAtual(), buscarCandidatura(id)]);
  if (!candidatura) return { ok: false, ...VAZIO, mensagem: "Esta candidatura não existe mais." };
  if (!podeDesistir(quem, candidatura)) {
    return { ok: false, ...VAZIO, mensagem: "Só quem se candidatou pode desistir." };
  }

  const resultado = await apagarCandidatura(candidatura.id);
  if (!resultado.ok) return { ok: false, ...VAZIO, mensagem: resultado.mensagem };

  updateTag("candidaturas");
  return { ok: true, ...VAZIO, mensagem: "Candidatura retirada." };
}
