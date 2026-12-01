"use client";

import { useFormStatus } from "react-dom";
import { classesDeBotao, type Variante } from "./ui/Botao";

// useFormStatus lê o <form> em volta. Por isso este botão é um componente
// separado: dentro do próprio formulário, o hook não enxerga o envio.
// Sem JavaScript, ele continua sendo um submit comum e o form funciona.
export default function BotaoDeEnviar({
  children,
  enviando,
  variante = "principal",
}: {
  children: React.ReactNode;
  enviando: string;
  variante?: Variante;
}) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} aria-disabled={pending} className={classesDeBotao(variante)}>
      {pending ? enviando : children}
    </button>
  );
}
