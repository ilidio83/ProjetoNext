export default function Carregando() {
  return (
    // O esqueleto tem mais ou menos a altura do conteúdo real, para a
    // página não pular quando o dado chega.
    <div className="grid gap-3" aria-busy="true" aria-label="Carregando a vaga">
      <div className="h-9 w-3/4 rounded bg-superficie motion-safe:animate-pulse" />
      <div className="h-5 w-1/2 rounded bg-superficie motion-safe:animate-pulse" />
      <div className="h-4 rounded bg-superficie motion-safe:animate-pulse" />
      <div className="h-4 rounded bg-superficie motion-safe:animate-pulse" />
      <div className="h-4 w-2/3 rounded bg-superficie motion-safe:animate-pulse" />
    </div>
  );
}
