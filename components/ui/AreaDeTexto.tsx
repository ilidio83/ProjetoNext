import { useId, type ComponentProps } from "react";
import { CLASSES_DE_CAMPO } from "./Campo";

// A irmã do Campo para texto longo. Mesma ligação de rótulo e erro.
type Props = ComponentProps<"textarea"> & {
  rotulo: string;
  erro?: string;
  dica?: string;
};

export default function AreaDeTexto({ rotulo, erro, dica, className = "", ...resto }: Props) {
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
      <textarea
        id={id}
        rows={6}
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
