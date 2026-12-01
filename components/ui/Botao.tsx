import type { ComponentProps } from "react";

export type Variante = "principal" | "secundario" | "perigo";

const PORVARIANTE: Record<Variante, string> = {
  principal: "border border-marca bg-marca text-marca-texto hover:opacity-90",
  secundario: "border border-borda-campo bg-cartao text-principal hover:bg-superficie",
  perigo: "border border-erro bg-cartao text-erro hover:bg-superficie",
};

// Separado do componente para o BotaoDeEnviar e o Link-com-cara-de-botão
// usarem as mesmas classes.
export function classesDeBotao(variante: Variante = "principal", extra = "") {
  return [
    "inline-flex min-h-10 cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2",
    "text-sm font-semibold no-underline hover:no-underline",
    "disabled:cursor-not-allowed disabled:opacity-60",
    "motion-safe:transition",
    PORVARIANTE[variante],
    extra,
  ].join(" ");
}

type Props = ComponentProps<"button"> & { variante?: Variante };

export default function Botao({ variante = "principal", className = "", type = "button", ...resto }: Props) {
  return <button type={type} className={classesDeBotao(variante, className)} {...resto} />;
}
