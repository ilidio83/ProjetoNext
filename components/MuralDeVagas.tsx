"use client";

import { useSearchParams } from "next/navigation";
import Filtros from "./Filtros";
import CardDeVaga from "./CardDeVaga";
import type { Vaga } from "@/lib/tipos";

const ORDEM_DA_CARREIRA = ["Estágio", "Júnior", "Pleno", "Sênior"];
// Valor fora da lista (uma vaga antiga com outro nome) vai para o fim.
function posicao(senioridade: string) {
  const i = ORDEM_DA_CARREIRA.indexOf(senioridade);
  return i === -1 ? ORDEM_DA_CARREIRA.length : i;
}

// "Júnior" e "junior" viram a mesma coisa: sem acento e minúsculo.
function normalizar(texto: string) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

// Os filtros moram na URL (?busca=&area=&iniciante=1), não em useState:
// o link copiado abre a mesma lista em outra aba, e o voltar do navegador
// funciona. A página /vagas continua estática (○): quem lê a URL é este
// componente de cliente, não o servidor.
export default function MuralDeVagas({ vagas }: { vagas: Vaga[] }) {
  const parametros = useSearchParams();
  const busca = parametros.get("busca") ?? "";
  const area = parametros.get("area") ?? "Todas";
  const senioridade = parametros.get("senioridade") ?? "Todas";
  const soIniciante = parametros.get("iniciante") === "1";

  // replaceState do navegador: o Next sincroniza o useSearchParams sem
  // recarregar nada, e cada letra digitada não vira uma entrada no histórico.
  function mudar(chave: string, valor: string | null) {
    const novos = new URLSearchParams(parametros.toString());
    if (valor) novos.set(chave, valor);
    else novos.delete(chave);
    const consulta = novos.toString();
    window.history.replaceState(null, "", consulta ? `?${consulta}` : location.pathname);
  }

  // Estado derivado: recalculado a cada renderização, nunca guardado.
  const areas = ["Todas", ...new Set(vagas.map((v) => v.area))];
  // Senioridade na ordem da carreira, não na ordem em que aparece.
  const senioridades = [
    "Todas",
    ...[...new Set(vagas.map((v) => v.senioridade))].sort((a, b) => posicao(a) - posicao(b)),
  ];
  const termo = normalizar(busca.trim());
  const visiveis = vagas.filter((vaga) => {
    const bateBusca =
      normalizar(vaga.titulo).includes(termo) || normalizar(vaga.empresa).includes(termo);
    const bateArea = area === "Todas" || vaga.area === area;
    const bateSenioridade = senioridade === "Todas" || vaga.senioridade === senioridade;
    const bateIniciante = !soIniciante || vaga.aceitaIniciante;
    return bateBusca && bateArea && bateSenioridade && bateIniciante;
  });
  const aceitamIniciante = visiveis.filter((v) => v.aceitaIniciante).length;

  return (
    <section className="grid gap-4">
      <Filtros
        busca={busca}
        aoMudarBusca={(valor) => mudar("busca", valor)}
        area={area}
        aoMudarArea={(valor) => mudar("area", valor === "Todas" ? null : valor)}
        areas={areas}
        senioridade={senioridade}
        aoMudarSenioridade={(valor) => mudar("senioridade", valor === "Todas" ? null : valor)}
        senioridades={senioridades}
        soIniciante={soIniciante}
        aoMudarIniciante={(valor) => mudar("iniciante", valor ? "1" : null)}
      />

      {/* aria-live: o leitor de tela lê a contagem nova a cada filtro. */}
      <p aria-live="polite" className="text-suave">
        <strong className="text-principal">{visiveis.length}</strong> de {vagas.length} vagas ·{" "}
        <strong className="text-principal">{aceitamIniciante}</strong> aceitam quem está começando
      </p>

      {visiveis.length === 0 ? (
        <p>Nenhuma vaga com esse filtro. Tente outra palavra.</p>
      ) : (
        <ul className="grid gap-3 md:grid-cols-2">
          {visiveis.map((vaga) => (
            <CardDeVaga key={vaga.id} vaga={vaga} />
          ))}
        </ul>
      )}
    </section>
  );
}
