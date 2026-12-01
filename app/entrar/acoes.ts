"use server";

import { AuthError } from "next-auth";
import { signIn, signOut } from "@/auth";
import { valoresDe } from "@/lib/formulario";
import type { Estado } from "@/lib/tipos";

export async function entrar(_estadoAnterior: Estado, dados: FormData): Promise<Estado> {
  const valores = valoresDe(dados);
  delete valores.senha; // senha nunca volta para a tela

  const destino = String(dados.get("de") ?? "");
  try {
    await signIn("credentials", {
      email: dados.get("email"),
      senha: dados.get("senha"),
      // Só caminhos do próprio site. "//outro.site" seria um redirecionamento aberto.
      redirectTo: destino.startsWith("/") && !destino.startsWith("//") ? destino : "/painel",
    });
  } catch (erro) {
    // Senha errada é recusa, não falha: volta para o formulário.
    if (erro instanceof AuthError) {
      return { ok: false, erros: {}, valores, mensagem: "E-mail ou senha não conferem." };
    }
    // O redirect de sucesso também chega aqui como exceção: deixa passar.
    throw erro;
  }
  return { ok: true, erros: {}, valores };
}

export async function sair() {
  await signOut({ redirectTo: "/" });
}
