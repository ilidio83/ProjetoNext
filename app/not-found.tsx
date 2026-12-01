import Link from "next/link";

export default function NaoEncontrado() {
  return (
    <div className="rounded-lg border border-dashed border-borda-campo bg-cartao p-6">
      <h1>404: página não encontrada</h1>
      <p className="mb-4 text-suave">Esse endereço não existe no Leque de Vagas.</p>
      <Link href="/">Voltar para o início</Link>
    </div>
  );
}
