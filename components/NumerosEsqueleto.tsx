// Mesma altura dos cartões reais, para a página não pular.
export default function NumerosEsqueleto() {
  return (
    <div className="grid gap-3 sm:grid-cols-3" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <div key={n} className="h-[90px] rounded-lg bg-superficie motion-safe:animate-pulse" />
      ))}
    </div>
  );
}
