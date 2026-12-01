import Link from "next/link";
import type { Vaga } from "@/lib/tipos";
import SeloIniciante from "./SeloIniciante";
import Etiqueta from "./Etiqueta";

// Sem estado e sem botão de arquivar: arquivar é coisa do dono, e mora
// no painel (aula 07). O card só mostra. O link cobre o card inteiro
// (after:absolute), mas só o título é lido como link.
export default function CardDeVaga({ vaga }: { vaga: Vaga }) {
  return (
    <li className="relative grid gap-3 rounded-lg border border-borda bg-cartao p-5 hover:border-marca motion-safe:transition-colors">
      <div className="grid gap-1">
        <p className="text-sm font-medium text-suave">{vaga.empresa}</p>
        <Link
          href={`/vagas/${vaga.id}`}
          className="text-lg font-semibold text-principal after:absolute after:inset-0 after:rounded-lg hover:text-marca hover:no-underline"
        >
          {vaga.titulo}
        </Link>
      </div>
      <div className="flex flex-wrap gap-2">
        <Etiqueta>{vaga.area}</Etiqueta>
        <Etiqueta>{vaga.senioridade}</Etiqueta>
        <Etiqueta>{vaga.local}</Etiqueta>
        {vaga.aceitaIniciante && <SeloIniciante />}
      </div>
    </li>
  );
}
