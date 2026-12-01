import type { Metadata } from "next";
import Link from "next/link";
import { listarEmpresas } from "@/lib/api";

export const metadata: Metadata = {
  title: "Empresas · Leque de Vagas",
  description: "As empresas que publicam vagas para quem está migrando para tecnologia.",
};

export default async function PaginaDeEmpresas() {
  const empresas = await listarEmpresas();

  return (
    <section className="grid gap-4">
      <h1 className="mb-0">Empresas</h1>
      <ul className="grid gap-3 md:grid-cols-2">
        {empresas.map((empresa) => (
          <li key={empresa.slug} className="relative rounded-lg border border-borda bg-cartao p-5 hover:border-marca motion-safe:transition-colors">
            <Link href={`/empresas/${empresa.slug}`} className="text-lg font-semibold text-principal after:absolute after:inset-0 after:rounded-lg hover:text-marca hover:no-underline">
              {empresa.nome}
            </Link>
            <p className="mt-1 line-clamp-2 text-sm text-suave">{empresa.sobre}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
