// O painel lê a sessão e busca na API a cada visita (ƒ). Enquanto isso,
// um esqueleto com a forma do painel, para a página não pular.
export default function CarregandoPainel() {
  return (
    <div className="grid gap-6" aria-busy="true" aria-label="Carregando o painel">
      <div className="h-9 w-1/2 rounded bg-superficie motion-safe:animate-pulse" />
      <div className="h-28 rounded-lg bg-superficie motion-safe:animate-pulse" />
      <div className="h-28 rounded-lg bg-superficie motion-safe:animate-pulse" />
    </div>
  );
}
