import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import FormularioDeVaga from "@/components/FormularioDeVaga";
import BotaoDeApagar from "@/components/BotaoDeApagar";
import { apagar, editarVaga } from "./acoes";
import { buscarVaga } from "@/lib/api";
import { usuarioAtual } from "@/lib/sessao";
import { podeEditarVaga } from "@/lib/permissoes";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Editar vaga · Leque de Vagas",
};

export default async function PaginaEditarVaga({ params }: Props) {
  const { id } = await params;
  const [quem, vaga] = await Promise.all([usuarioAtual(), buscarVaga(id)]);

  if (!quem) redirect(`/entrar?de=/vagas/${id}/editar`);
  if (!vaga) notFound();

  if (!podeEditarVaga(quem, vaga)) {
    return (
      <section className="grid gap-3">
        <h1 className="mb-0">Editar vaga</h1>
        <p role="alert" className="text-erro">
          Só quem publicou esta vaga pode editar.
        </p>
        <Link href={`/vagas/${vaga.id}`}>Voltar para a vaga</Link>
      </section>
    );
  }

  return (
    <section className="grid gap-8">
      <div className="grid gap-4">
        <h1 className="mb-0">Editar vaga</h1>
        <div className="rounded-lg border border-borda bg-cartao p-6">
          <FormularioDeVaga
            acao={editarVaga.bind(null, vaga.id)}
            vaga={vaga}
            botao="Salvar alterações"
            enviando="Salvando…"
          />
        </div>
      </div>

      <section aria-labelledby="titulo-apagar" className="grid gap-3 rounded-lg border border-erro bg-cartao p-4">
        <h2 id="titulo-apagar" className="mb-0">
          Apagar a vaga
        </h2>
        <p className="text-suave">
          Some do site e leva junto as candidaturas. Não tem volta: para tirar do ar por um tempo,
          arquive pelo painel.
        </p>
        <BotaoDeApagar
          acao={apagar.bind(null, vaga.id)}
          pergunta={`Apagar a vaga "${vaga.titulo}"? Não tem como desfazer.`}
        >
          Apagar a vaga
        </BotaoDeApagar>
      </section>
    </section>
  );
}
