import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormularioDeEmpresa from "./formulario";
import { salvarEmpresa } from "./acoes";
import { buscarEmpresa } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarEmpresa } from "@/lib/permissoes";

type Props = { params: Promise<{ slug: string }> };

export const metadata: Metadata = {
  title: "Editar perfil · Leque de Vagas",
};

export default async function PaginaEditarEmpresa({ params }: Props) {
  const { slug } = await params;
  const [quem, empresa] = await Promise.all([usuarioAtual(), buscarEmpresa(slug)]);

  if (!quem) redirect(`/entrar?de=/empresas/${slug}/editar`);
  if (!empresa) notFound();

  // A tela avisa; a ação confere de novo na hora de salvar.
  if (!podeEditarEmpresa(quem, slug)) {
    return (
      <section className="grid gap-3">
        <h1 className="mb-0">Editar perfil</h1>
        <p role="alert" className="text-erro">
          Só quem fala pela {empresa.nome} edita este perfil.
        </p>
        <Link href={`/empresas/${slug}`}>Voltar para a empresa</Link>
      </section>
    );
  }

  return (
    <section className="grid gap-4">
      <h1 className="mb-0">Editar perfil da {empresa.nome}</h1>
      <div className="rounded-lg border border-borda bg-cartao p-6">
        <FormularioDeEmpresa acao={salvarEmpresa.bind(null, slug)} empresa={empresa} />
      </div>
      <Link href={`/empresas/${slug}`}>Ver o perfil público</Link>
    </section>
  );
}
