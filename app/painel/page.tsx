import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  buscarEmpresa,
  contarCandidaturas,
  listarArquivadasDoAutor,
  listarCandidaturasDe,
  listarVagasDoAutor,
} from "@/lib/api";
import { usuarioAtual, type Quem } from "@/lib/sessao";
import { podePublicar } from "@/lib/permissoes";
import { arquivar, desarquivar } from "@/app/vagas/acoes";
import { apagar } from "@/app/vagas/[id]/editar/acoes";
import { sair } from "@/app/entrar/acoes";
import { apagarConta, desistir } from "./acoes";
import BotaoDeEnviar from "@/components/BotaoDeEnviar";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import { classesDeBotao } from "@/components/ui/Botao";
import type { Vaga } from "@/lib/tipos";

export const metadata: Metadata = {
  title: "Painel · Leque de Vagas",
};

// Arquivo dividido pelas quatro frentes: cada uma ACRESCENTA o seu pedaço.
export default async function Painel() {
  const quem = await usuarioAtual();
  if (!quem) redirect("/entrar?de=/painel");

  return (
    <section className="grid gap-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="mb-1">Olá, {quem.nome}</h1>
          <p className="text-suave">
            {quem.email} · {quem.papel === "empresa" ? "empresa" : "candidata"}
          </p>
        </div>
        <form action={sair}>
          <BotaoDeEnviar variante="secundario" enviando="Saindo…">
            Sair
          </BotaoDeEnviar>
        </form>
      </div>

      {podePublicar(quem) ? <PainelDaEmpresa quem={quem} /> : <PainelDaCandidata quem={quem} />}

      {/* FRENTE 3: apagar a conta, para todo mundo, no fim do painel. */}
      <section aria-labelledby="titulo-conta" className="grid gap-3 rounded-lg border border-erro bg-cartao p-4">
        <h2 id="titulo-conta" className="mb-0">
          Apagar a minha conta
        </h2>
        <p className="text-suave">
          Apaga a conta e as suas candidaturas. Quem publicou vagas precisa apagá-las antes.
        </p>
        <BotaoDeApagar
          acao={apagarConta}
          pergunta="Apagar a sua conta? Não tem como desfazer."
        >
          Apagar a minha conta
        </BotaoDeApagar>
      </section>
    </section>
  );
}

async function PainelDaEmpresa({ quem }: { quem: Quem & { empresaSlug: string } }) {
  const [vagas, arquivadas, empresa] = await Promise.all([
    listarVagasDoAutor(quem.id),
    listarArquivadasDoAutor(quem.id),
    buscarEmpresa(quem.empresaSlug),
  ]);
  // FRENTE 2: a API não manda a contagem junto da vaga; conta à parte.
  const candidatos = await Promise.all(vagas.map((vaga) => contarCandidaturas(vaga.id)));

  return (
    <>
      <section aria-labelledby="titulo-suas-vagas" className="grid gap-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 id="titulo-suas-vagas" className="mb-0">
            Suas vagas na {empresa?.nome ?? quem.empresaSlug}
          </h2>
          <div className="flex flex-wrap gap-2">
            {/* FRENTE 2: o link de editar o perfil mora aqui, não na página pública. */}
            <Link href={`/empresas/${quem.empresaSlug}/editar`} className={classesDeBotao("secundario")}>
              Editar perfil
            </Link>
            <Link href="/vagas/nova" className={classesDeBotao("principal")}>
              Publicar vaga
            </Link>
          </div>
        </div>

        {vagas.length === 0 ? (
          <p className="text-suave">Nenhuma vaga aberta publicada por você.</p>
        ) : (
          <ul className="grid gap-3">
            {vagas.map((vaga, i) => (
              <LinhaDeVaga
                key={vaga.id}
                vaga={vaga}
                extra={`${candidatos[i]} candidatura${candidatos[i] === 1 ? "" : "s"}`}
              >
                <Link href={`/vagas/${vaga.id}/editar`} className={classesDeBotao("secundario")}>
                  Editar
                </Link>
                {/* FRENTE 4: arquivar mora no painel, não no mural. */}
                <form action={arquivar}>
                  <input type="hidden" name="id" value={vaga.id} />
                  <BotaoDeEnviar variante="secundario" enviando="Arquivando…">
                    Arquivar
                  </BotaoDeEnviar>
                </form>
                {/* FRENTE 2: apagar pelo painel, a mesma ação da página de editar. */}
                <BotaoDeApagar
                  acao={apagar.bind(null, vaga.id)}
                  pergunta={`Apagar a vaga "${vaga.titulo}"? Não tem como desfazer.`}
                >
                  Apagar
                </BotaoDeApagar>
              </LinhaDeVaga>
            ))}
          </ul>
        )}
      </section>

      {/* FRENTE 1: desarquivar. */}
      <section aria-labelledby="titulo-arquivadas" className="grid gap-3">
        <h2 id="titulo-arquivadas" className="mb-0">
          Arquivadas
        </h2>
        {arquivadas.length === 0 ? (
          <p className="text-suave">Nenhuma vaga arquivada.</p>
        ) : (
          <ul className="grid gap-3">
            {arquivadas.map((vaga) => (
              <LinhaDeVaga key={vaga.id} vaga={vaga}>
                <form action={desarquivar}>
                  <input type="hidden" name="id" value={vaga.id} />
                  <BotaoDeEnviar variante="secundario" enviando="Desarquivando…">
                    Desarquivar
                  </BotaoDeEnviar>
                </form>
              </LinhaDeVaga>
            ))}
          </ul>
        )}
      </section>
    </>
  );
}

// FRENTE 3: as candidaturas da pessoa. FRENTE 4: desistir.
async function PainelDaCandidata({ quem }: { quem: Quem }) {
  const candidaturas = await listarCandidaturasDe(quem.id);

  return (
    <section aria-labelledby="titulo-candidaturas" className="grid gap-3">
      <h2 id="titulo-candidaturas" className="mb-0">
        Suas candidaturas
      </h2>
      {candidaturas.length === 0 ? (
        <p className="text-suave">
          Nenhuma ainda. <Link href="/vagas">Veja as vagas abertas</Link>.
        </p>
      ) : (
        <ul className="grid gap-3">
          {candidaturas.map((c) => (
            <li
              key={c.id}
              className="flex flex-wrap items-start justify-between gap-3 rounded-lg border border-borda bg-cartao p-4"
            >
              <div className="min-w-0">
                {/* A vaga pode ter sido apagada: c.vaga é null. */}
                {c.vaga ? (
                  <Link href={`/vagas/${c.vaga.id}`} className="font-semibold">
                    {c.vaga.titulo}
                  </Link>
                ) : (
                  <span className="font-semibold">Vaga removida</span>
                )}
                <p className="text-sm text-suave">
                  {c.vaga?.empresa ? `${c.vaga.empresa} · ` : ""}enviada em{" "}
                  {new Date(c.enviadaEm).toLocaleDateString("pt-BR", { timeZone: "UTC" })}
                </p>
                <p className="text-sm text-suave">
                  {c.nome} · {c.email} · {c.habilidades.join(", ")}
                </p>
              </div>
              <BotaoDeApagar
                acao={desistir.bind(null, c.id)}
                pergunta={`Desistir da vaga "${c.vaga?.titulo ?? "removida"}"?`}
                enviando="Desistindo…"
              >
                Desistir
              </BotaoDeApagar>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function LinhaDeVaga({
  vaga,
  extra,
  children,
}: {
  vaga: Vaga;
  extra?: string;
  children: React.ReactNode;
}) {
  return (
    <li className="grid gap-3 rounded-lg border border-borda bg-cartao p-4">
      <div className="min-w-0">
        <Link href={`/vagas/${vaga.id}`} className="font-semibold">
          {vaga.titulo}
        </Link>
        <p className="text-sm text-suave">
          {vaga.area} · {vaga.senioridade} · {vaga.local}
          {extra && ` · ${extra}`}
        </p>
      </div>
      <div className="flex flex-wrap items-start gap-2">{children}</div>
    </li>
  );
}
