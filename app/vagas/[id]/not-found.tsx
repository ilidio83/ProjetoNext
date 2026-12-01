import Link from "next/link";

export default function VagaNaoEncontrada() {
  return (
    <div className="rounded-lg border border-dashed border-borda-campo bg-cartao p-6">
      <h1>Vaga não encontrada</h1>
      <p className="mb-4 text-suave">Ela pode ter sido preenchida ou removida.</p>
      <Link href="/vagas">Ver todas as vagas</Link>
    </div>
  );
}
