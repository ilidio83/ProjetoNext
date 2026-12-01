"use client";

import { useActionState } from "react";
import Campo from "./ui/Campo";
import AreaDeTexto from "./ui/AreaDeTexto";
import BotaoDeEnviar from "./BotaoDeEnviar";
import { CLASSES_DE_CAMPO } from "./ui/Campo";
import { ESTADO_INICIAL, type Estado, type Vaga } from "@/lib/tipos";

const AREAS = ["Front-end", "Back-end", "Dados", "QA", "Design", "Mobile", "DevOps", "Suporte"];
const SENIORIDADES = ["Estágio", "Júnior", "Pleno", "Sênior"];

// Um formulário só para publicar e editar. A diferença entre os dois
// é a ação, o texto do botão e os valores iniciais.
export default function FormularioDeVaga({
  acao,
  vaga,
  botao,
  enviando,
}: {
  acao: (estadoAnterior: Estado, dados: FormData) => Promise<Estado>;
  vaga?: Vaga;
  botao: string;
  enviando: string;
}) {
  const [estado, despachar] = useActionState(acao, ESTADO_INICIAL);

  // Depois de uma recusa, vale o que a pessoa digitou; antes, a vaga.
  const recusado = Object.keys(estado.valores).length > 0;
  const valor = (campo: keyof Vaga) =>
    recusado ? (estado.valores[campo] ?? "") : String(vaga?.[campo] ?? "");
  const aceitaIniciante = recusado ? estado.valores.aceitaIniciante === "on" : Boolean(vaga?.aceitaIniciante);

  return (
    // O React 19 limpa o formulário depois de cada envio. A `key` muda com
    // os valores devolvidos e recria o form preenchido (inclusive o checkbox).
    <form key={JSON.stringify(estado.valores)} action={despachar} noValidate className="grid gap-4">
      {estado.mensagem && (
        <p role="alert" className="rounded-lg border border-erro p-3 text-erro">
          {estado.mensagem}
        </p>
      )}

      <Campo rotulo="Título" name="titulo" defaultValue={valor("titulo")} erro={estado.erros.titulo} required />

      <div className="grid gap-4 sm:grid-cols-2">
        <Seletor rotulo="Área" name="area" opcoes={AREAS} valor={valor("area")} erro={estado.erros.area} />
        <Seletor
          rotulo="Senioridade"
          name="senioridade"
          opcoes={SENIORIDADES}
          valor={valor("senioridade")}
          erro={estado.erros.senioridade}
        />
      </div>

      <Campo
        rotulo="Local"
        name="local"
        dica="Remoto, híbrido ou a cidade."
        defaultValue={valor("local")}
        erro={estado.erros.local}
        required
      />

      <AreaDeTexto
        rotulo="Descrição"
        name="descricao"
        dica="De 80 a 2000 caracteres: o dia a dia, o time, o que a pessoa vai aprender."
        defaultValue={valor("descricao")}
        erro={estado.erros.descricao}
        required
      />

      {/* O rótulo inteiro é clicável: o input mora dentro do label. */}
      <label className="flex cursor-pointer items-center gap-2">
        <input
          type="checkbox"
          name="aceitaIniciante"
          defaultChecked={aceitaIniciante}
          className="size-4 accent-foco"
        />
        Aceita quem está começando
      </label>

      <div>
        <BotaoDeEnviar enviando={enviando}>{botao}</BotaoDeEnviar>
      </div>
    </form>
  );
}

function Seletor({
  rotulo,
  name,
  opcoes,
  valor,
  erro,
}: {
  rotulo: string;
  name: string;
  opcoes: string[];
  valor: string;
  erro?: string;
}) {
  const id = `campo-${name}`;
  // Uma vaga antiga pode ter um valor fora da lista: ele continua lá.
  const lista = valor && !opcoes.includes(valor) ? [valor, ...opcoes] : opcoes;

  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="font-medium">
        {rotulo}
      </label>
      <select
        id={id}
        name={name}
        defaultValue={valor}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${id}-erro` : undefined}
        className={CLASSES_DE_CAMPO}
      >
        <option value="">Escolha…</option>
        {lista.map((opcao) => (
          <option key={opcao} value={opcao}>
            {opcao}
          </option>
        ))}
      </select>
      {erro && (
        <p id={`${id}-erro`} className="text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
