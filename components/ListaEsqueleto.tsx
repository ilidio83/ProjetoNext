export default function ListaEsqueleto() {
  return (
    <ul className="grid gap-3" aria-hidden="true">
      {[1, 2, 3].map((n) => (
        <li key={n} className="h-28 rounded-lg bg-superficie motion-safe:animate-pulse" />
      ))}
    </ul>
  );
}
