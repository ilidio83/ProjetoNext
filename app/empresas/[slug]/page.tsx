import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listarEmpresas, buscarEmpresa, listarVagasDaEmpresa } from "@/lib/api";
import AbasDaEmpresa from "@/components/AbasDaEmpresa";

type Props = { params: Promise<{ slug: string }> };

// A pasta é [slug], então a chave precisa ser `slug`.
export async function generateStaticParams() {
  const empresas = await listarEmpresas();
  return empresas.map((empresa) => ({ slug: empresa.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const empresa = await buscarEmpresa(slug);
  if (!empresa) return { title: "Empresa não encontrada · Leque de Vagas" };

  return {
    title: `${empresa.nome} · Leque de Vagas`,
    description: empresa.sobre.slice(0, 150),
  };
}

// Página estática (●) e sem "editar perfil": o link de editar mora no
// painel de quem fala pela empresa. Ler a sessão aqui deixaria a página ƒ.
export default async function PaginaDaEmpresa({ params }: Props) {
  const { slug } = await params;

  // As duas buscas não dependem uma da outra: acontecem AO MESMO TEMPO.
  const [empresa, vagas] = await Promise.all([buscarEmpresa(slug), listarVagasDaEmpresa(slug)]);

  if (!empresa) notFound();

  return (
    <section className="grid gap-4">
      <h1 className="mb-0">{empresa.nome}</h1>
      <AbasDaEmpresa
        empresa={{ nome: empresa.nome, sobre: empresa.sobre, site: empresa.site }}
        vagas={vagas}
      />
    </section>
  );
}
