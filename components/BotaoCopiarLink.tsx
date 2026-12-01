"use client";

import { useState } from "react";
import Botao from "./ui/Botao";

export default function BotaoCopiarLink({ titulo }: { titulo: string }) {
  const [copiado, setCopiado] = useState(false);

  return (
    <div className="flex flex-wrap items-center gap-3">
      <Botao
        variante="secundario"
        onClick={async () => {
          // location e navigator só existem no navegador: é por isso que
          // este arquivo é de cliente.
          await navigator.clipboard.writeText(location.href);
          setCopiado(true);
        }}
      >
        <span aria-hidden="true">🔗</span> Copiar link
      </Botao>
      {/* role="status": o leitor de tela anuncia sem tirar o foco do botão. */}
      <p role="status" className="text-sm text-sucesso">
        {copiado ? `Link de “${titulo}” copiado.` : ""}
      </p>
    </div>
  );
}
