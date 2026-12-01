import { buscarNumeros } from "@/lib/api";

// Quem espera é este componente, e o await mora AQUI DENTRO. Se a página
// fizesse o await e passasse o número por prop, o Suspense em volta não
// teria mais nada para fazer.
export default async function NumerosDoCatalogo() {
  const { total, aceitamIniciante, porArea } = await buscarNumeros();
  const areas = Object.keys(porArea).length;

  const itens = [
    { valor: total, rotulo: "vagas abertas" },
    { valor: aceitamIniciante, rotulo: "aceitam quem está começando" },
    { valor: areas, rotulo: "áreas de atuação" },
  ];

  return (
    <dl className="grid gap-3 sm:grid-cols-3">
      {itens.map(({ valor, rotulo }) => (
        <div key={rotulo} className="rounded-lg border border-borda bg-cartao p-4">
          <dt className="text-sm text-suave">{rotulo}</dt>
          <dd className="text-3xl font-semibold tracking-tight text-marca">{valor}</dd>
        </div>
      ))}
    </dl>
  );
}
