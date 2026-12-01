"use server";

import { signIn } from "@/auth";
import { EsquemaDoCadastro } from "@/lib/esquemas";
import { porCampo, valoresDe } from "@/lib/formulario";
import { guardarPessoa } from "@/lib/api";
import type { Estado } from "@/lib/tipos";

export async function cadastrar(_estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha; // a senha nunca volta para a tela

  const analise = EsquemaDoCadastro.safeParse(Object.fromEntries(dados));
  if (!analise.success) {
    return { ok: false, erros: porCampo(analise.error), valores };
  }

  // Só nome, e-mail e senha. Sem `papel`: a API cria como candidata.
  // A API guarda o hash; o site nunca vê a senha de novo.
  const { nome, email, senha } = analise.data;
  const resultado = await guardarPessoa({ nome, email, senha });
  if (!resultado.ok) {
    // E-mail repetido volta como 409 com a mensagem embaixo do campo.
    return { ok: false, erros: resultado.erros, valores, mensagem: resultado.mensagem };
  }

  // Criou: já entra. O signIn redireciona (lança), por isso vem por último.
  await signIn("credentials", { email, senha, redirectTo: "/painel" });
  return { ok: true, erros: {}, valores };
}
