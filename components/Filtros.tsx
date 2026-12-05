// Sem useState e sem "use client": este componente não lembra de nada.
// Ele mostra o que recebe e avisa quando alguém mexe. (Roda no navegador
// porque quem o usa, o MuralDeVagas, é de cliente.)

const CHIP =
  "cursor-pointer rounded-md border border-borda-campo bg-cartao px-3 py-1.5 text-sm font-medium " +
  "hover:border-marca aria-pressed:border-marca aria-pressed:bg-marca aria-pressed:text-marca-texto";

export default function Filtros({
  busca,
  aoMudarBusca,
  area,
  aoMudarArea,
  areas,
  senioridade,
  aoMudarSenioridade,
  senioridades,
  soIniciante,
  aoMudarIniciante,
}: {
  busca: string;
  aoMudarBusca: (valor: string) => void;
  area: string;
  aoMudarArea: (valor: string) => void;
  areas: string[];
  senioridade: string;
  aoMudarSenioridade: (valor: string) => void;
  senioridades: string[];
  soIniciante: boolean;
  aoMudarIniciante: (valor: boolean) => void;
}) {
  return (
    <div className="grid gap-3 rounded-lg border border-borda bg-cartao p-4">
      {/* O rótulo existe para o leitor de tela, mesmo escondido da tela. */}
      <label htmlFor="busca-vagas" className="sr-only">
        Buscar por título ou empresa
      </label>
      <input
        id="busca-vagas"
        type="search"
        placeholder="Buscar por título ou empresa"
        value={busca}
        onChange={(e) => aoMudarBusca(e.target.value)}
        className="w-full rounded-md border border-borda-campo bg-cartao px-3 py-2"
      />

      <GrupoDeChips rotulo="Área" opcoes={areas} escolhida={area} aoEscolher={aoMudarArea} />
      <GrupoDeChips
        rotulo="Senioridade"
        opcoes={senioridades}
        escolhida={senioridade}
        aoEscolher={aoMudarSenioridade}
      />

      <div>
        <button
          type="button"
          aria-pressed={soIniciante}
          className={CHIP}
          onClick={() => aoMudarIniciante(!soIniciante)}
        >
          Só as que aceitam quem está começando
        </button>
      </div>
    </div>
  );
}

// Uma linha de chips com nome para o leitor de tela (role="group").
// aria-pressed: o leitor diz "pressionado" no chip escolhido, e o mesmo
// atributo pinta o chip (aria-pressed:), sem ternário de classe.
function GrupoDeChips({
  rotulo,
  opcoes,
  escolhida,
  aoEscolher,
}: {
  rotulo: string;
  opcoes: string[];
  escolhida: string;
  aoEscolher: (valor: string) => void;
}) {
  return (
    <div role="group" aria-label={`Filtrar por ${rotulo.toLowerCase()}`} className="flex flex-wrap items-center gap-2">
      <span aria-hidden="true" className="w-full text-sm font-medium text-suave sm:w-24">
        {rotulo}
      </span>
      {opcoes.map((nome) => (
        <button
          key={nome}
          type="button"
          aria-pressed={nome === escolhida}
          className={CHIP}
          onClick={() => aoEscolher(nome)}
        >
          {nome}
        </button>
      ))}
    </div>
  );
}
