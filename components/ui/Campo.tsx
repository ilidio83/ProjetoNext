import { useId, type ComponentProps } from "react";

// Rótulo, campo e erro ligados de um jeito só, para o projeto inteiro.
// O leitor de tela anuncia "inválido" (aria-invalid) e lê a mensagem
// (aria-describedby) quando o foco chega no campo.
type Props = ComponentProps<"input"> & {
  rotulo: string;
  erro?: string;
  dica?: string;
};

export const CLASSES_DE_CAMPO =
  "w-full rounded-md border border-borda-campo bg-cartao px-3 py-2 text-principal " +
  "aria-invalid:border-erro";

export default function Campo({ rotulo, erro, dica, className = "", ...resto }: Props) {
  const id = useId();
  const idDoErro = `${id}-erro`;
  const idDaDica = `${id}-dica`;
  const descritoPor = [dica && idDaDica, erro && idDoErro].filter(Boolean).join(" ") || undefined;

  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="font-medium">
        {rotulo}
      </label>
      {dica && (
        <p id={idDaDica} className="text-sm text-suave">
          {dica}
        </p>
      )}
      <input
        id={id}
        aria-invalid={erro ? true : undefined}
        aria-describedby={descritoPor}
        className={`${CLASSES_DE_CAMPO} ${className}`}
        {...resto}
      />
      {erro && (
        <p id={idDoErro} className="text-sm text-erro">
          {erro}
        </p>
      )}
    </div>
  );
}
