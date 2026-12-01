"use client";

import { useActionState } from "react";
import Link from "next/link";
import BotaoDeEnviar from "./BotaoDeEnviar";
import { enviarCandidatura } from "@/app/vagas/[id]/acoes";
import { ESTADO_INICIAL } from "@/lib/tipos";

const HABILIDADES = [
  "HTML e CSS",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "Node.js",
  "Java",
  "SQL",
  "Python",
  "Testes",
  "Figma",
  "Git",
];

// Até a aula 05 este formulário só guardava no navegador. Agora ele manda
// para a Server Action, que grava na API. Nome e e-mail saem da conta.
export default function FormularioDeCandidatura({
  vagaId,
  tituloDaVaga,
}: {
  vagaId: string;
  tituloDaVaga: string;
}) {
  const [estado, despachar] = useActionState(enviarCandidatura, ESTADO_INICIAL);
  const marcadas = (estado.valores.habilidades ?? "").split("|");
  const erroDeHabilidades = estado.erros.habilidades;

  if (estado.ok) {
    return (
      <div role="status" className="rounded-xl bg-sucesso-fundo p-4 text-sucesso">
        <p className="font-semibold">{estado.mensagem}</p>
        <p>
          Sua candidatura para “{tituloDaVaga}” está no seu <Link href="/painel">painel</Link>.
        </p>
      </div>
    );
  }

  return (
    <form key={JSON.stringify(estado.valores)} action={despachar} noValidate className="grid gap-4">
      <input type="hidden" name="vagaId" value={vagaId} />

      {/* fieldset + legend: o leitor de tela anuncia "Habilidades, grupo"
          ao entrar em qualquer checkbox, e lê o erro junto. */}
      <fieldset
        aria-describedby={erroDeHabilidades ? "erro-habilidades" : undefined}
        aria-invalid={erroDeHabilidades ? true : undefined}
        className="grid gap-2 rounded-lg border border-borda bg-cartao p-4 aria-invalid:border-erro"
      >
        <legend className="px-1 font-medium">Habilidades</legend>
        <p className="text-sm text-suave">Marque o que você já usou, mesmo que pouco.</p>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
          {HABILIDADES.map((habilidade) => (
            <label key={habilidade} className="flex cursor-pointer items-center gap-2">
              <input
                type="checkbox"
                name="habilidades"
                value={habilidade}
                defaultChecked={marcadas.includes(habilidade)}
                className="size-4 accent-foco"
              />
              {habilidade}
            </label>
          ))}
        </div>
        {erroDeHabilidades && (
          <p id="erro-habilidades" className="text-sm text-erro">
            {erroDeHabilidades}
          </p>
        )}
      </fieldset>

      {estado.mensagem && (
        <p role="alert" className="text-erro">
          {estado.mensagem}{" "}
          {estado.mensagem.startsWith("Entre") && <Link href={`/entrar?de=/vagas/${vagaId}`}>Entrar</Link>}
        </p>
      )}

      <div>
        <BotaoDeEnviar enviando="Enviando…">Enviar candidatura</BotaoDeEnviar>
      </div>
    </form>
  );
}
