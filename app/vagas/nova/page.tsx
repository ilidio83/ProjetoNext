import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import { criarVaga } from "./acoes";
import { usuarioAtual } from "@/lib/sessao";
import { podePublicar } from "@/lib/permissoes";
import { buscarEmpresa } from "@/lib/api";

export const metadata: Metadata = {
  title: "Publicar vaga · Leque de Vagas",
};

export default async function PaginaNovaVaga() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar?de=/vagas/nova");

  // A tela avisa antes; a ação confere de novo na hora de gravar.
  if (!podePublicar(quem)) {
    return (
      <section className="grid gap-3">
        <h1 className="mb-0">Publicar vaga</h1>
        <p role="alert" className="text-erro">
          Só quem publica por uma empresa pode abrir vaga aqui.
        </p>
        <Link href="/vagas">Ver as vagas</Link>
      </section>
    );
  }

  const empresa = await buscarEmpresa(quem.empresaSlug);

  return (
    <section className="grid gap-4">
      <h1 className="mb-0">Publicar vaga</h1>
      <p className="text-suave">
        A vaga sai em nome de <strong className="text-principal">{empresa?.nome ?? quem.empresaSlug}</strong>.
      </p>
      <div className="rounded-lg border border-borda bg-cartao p-6">
        <FormularioDeVaga acao={criarVaga} botao="Publicar vaga" enviando="Publicando…" />
      </div>
    </section>
  );
}
