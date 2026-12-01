import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { listarVagas, buscarVaga } from "@/lib/api";
import DescricaoDaVaga from "@/components/DescricaoDaVaga";
import BotaoCopiarLink from "@/components/BotaoCopiarLink";
import SeloIniciante from "@/components/SeloIniciante";
import Etiqueta from "@/components/Etiqueta";
import FormularioDeCandidatura from "@/components/FormularioDeCandidatura";

// Desde o Next 15, params é uma Promise. É por isso que ele leva await.
type Props = { params: Promise<{ id: string }> };

// ─── A LISTA DO QUE PRÉ-GERAR (●) ──────────────────────────────────────
// Roda no build. Vaga publicada depois é gerada no primeiro acesso, e o
// updateTag("vagas") das ações renova as que mudaram.
export async function generateStaticParams() {
  const vagas = await listarVagas();
  // A chave tem que se chamar `id`, igual à pasta [id]. E o valor é texto.
  return vagas.map((vaga) => ({ id: String(vaga.id) }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  // Aqui NÃO se chama notFound(): quem decide isso é a página.
  if (!vaga) return { title: "Vaga não encontrada · Leque de Vagas" };

  return {
    title: `${vaga.titulo} · ${vaga.empresa}`,
    description: vaga.descricao.slice(0, 150),
  };
}

export default async function PaginaDaVaga({ params }: Props) {
  const { id } = await params;
  const vaga = await buscarVaga(id);

  // notFound() interrompe a renderização e entrega o not-found.tsx.
  if (!vaga) notFound();

  const publicada = new Date(vaga.publicadaEm).toLocaleDateString("pt-BR", { timeZone: "UTC" });

  const ficha = [
    { rotulo: "Empresa", valor: vaga.empresa },
    { rotulo: "Área", valor: vaga.area },
    { rotulo: "Senioridade", valor: vaga.senioridade },
    { rotulo: "Local", valor: vaga.local },
    { rotulo: "Publicada em", valor: publicada },
  ];

  return (
    <article className="grid gap-6">
      <header className="grid gap-3">
        <Link href={`/empresas/${vaga.empresaSlug}`} className="text-sm font-semibold">
          {vaga.empresa}
        </Link>
        <h1 className="mb-0">{vaga.titulo}</h1>
        <div className="flex flex-wrap gap-2">
          <Etiqueta>{vaga.area}</Etiqueta>
          <Etiqueta>{vaga.senioridade}</Etiqueta>
          <Etiqueta>{vaga.local}</Etiqueta>
          {vaga.aceitaIniciante && <SeloIniciante />}
        </div>
      </header>

      {/* Arquivada continua abrindo pelo endereço, mas avisa. */}
      {vaga.arquivada && (
        <p role="status" className="rounded-lg border border-borda-campo bg-cartao p-3 text-suave">
          Esta vaga foi arquivada e não aparece mais no mural.
        </p>
      )}

      <div className="grid items-start gap-6 lg:grid-cols-[1fr_18rem]">
        <div className="grid gap-6">
          <section aria-labelledby="titulo-descricao" className="grid gap-3 rounded-lg border border-borda bg-cartao p-6">
            <h2 id="titulo-descricao" className="mb-0">
              Sobre a vaga
            </h2>
            <DescricaoDaVaga texto={vaga.descricao} />
          </section>

          {!vaga.arquivada && (
            <section aria-labelledby="titulo-candidatura" className="grid gap-3 rounded-lg border border-borda bg-cartao p-6">
              <h2 id="titulo-candidatura" className="mb-0">
                Candidatar-se
              </h2>
              <FormularioDeCandidatura vagaId={vaga.id} tituloDaVaga={vaga.titulo} />
            </section>
          )}
        </div>

        <aside aria-labelledby="titulo-ficha" className="grid gap-4 rounded-lg border border-borda bg-cartao p-6">
          <h2 id="titulo-ficha" className="mb-0">
            Resumo
          </h2>
          <dl className="grid gap-3 text-sm">
            {ficha.map(({ rotulo, valor }) => (
              <div key={rotulo} className="grid gap-0.5">
                <dt className="text-suave">{rotulo}</dt>
                <dd className="font-medium">{valor}</dd>
              </div>
            ))}
          </dl>
          <BotaoCopiarLink titulo={vaga.titulo} />
        </aside>
      </div>
    </article>
  );
}
