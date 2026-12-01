import Link from "next/link";
import { Suspense } from "react";
import NumerosDoCatalogo from "@/components/NumerosDoCatalogo";
import NumerosEsqueleto from "@/components/NumerosEsqueleto";
import { classesDeBotao } from "@/components/ui/Botao";

const PASSOS = [
  {
    titulo: "Para empresas",
    texto: "Publique vagas de entrada em nome da sua empresa e acompanhe as candidaturas pelo painel.",
  },
  {
    titulo: "Para quem está mudando",
    texto: "Encontre vagas que aceitam quem está começando e se candidate com as habilidades que já tem.",
  },
  {
    titulo: "Regras claras",
    texto: "Cada vaga tem dono. Só quem publicou edita, arquiva ou apaga, e cada pessoa vê só o que é seu.",
  },
];

export default function Inicio() {
  return (
    <div className="grid gap-12">
      <section className="grid gap-6 rounded-xl border border-borda bg-cartao p-6 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-wider text-marca">
          Recrutamento para transição de carreira
        </p>
        <h1 className="mb-0 max-w-2xl text-3xl sm:text-4xl">
          Vagas de tecnologia para quem está mudando de carreira
        </h1>
        <p className="max-w-2xl text-lg text-suave">
          Empresas publicam vagas de entrada. Quem está migrando para tecnologia encontra a vaga
          certa e se candidata em poucos passos.
        </p>
        <div className="flex flex-wrap gap-3">
          <Link href="/vagas" className={classesDeBotao("principal")}>
            Ver as vagas abertas
          </Link>
          <Link href="/entrar" className={classesDeBotao("secundario")}>
            Entrar na conta
          </Link>
        </div>
      </section>

      <section aria-labelledby="titulo-numeros" className="grid gap-4">
        <h2 id="titulo-numeros" className="mb-0">
          O catálogo hoje
        </h2>
        <Suspense fallback={<NumerosEsqueleto />}>
          <NumerosDoCatalogo />
        </Suspense>
      </section>

      <section aria-labelledby="titulo-como" className="grid gap-4">
        <h2 id="titulo-como" className="mb-0">
          Como funciona
        </h2>
        <ul className="grid gap-3 sm:grid-cols-3">
          {PASSOS.map(({ titulo, texto }) => (
            <li key={titulo} className="rounded-lg border border-borda bg-cartao p-5">
              <h3 className="mb-2 font-semibold">{titulo}</h3>
              <p className="text-sm text-suave">{texto}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
