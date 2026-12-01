import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import FormularioDeEntrar from "./formulario";

export const metadata: Metadata = {
  title: "Entrar · Leque de Vagas",
};

// A página não lê searchParams no servidor para continuar estática (○).
// O formulário de cliente pega o "de" sozinho.
export default function PaginaDeEntrar() {
  return (
    <section className="mx-auto grid w-full max-w-md gap-4 rounded-lg border border-borda bg-cartao p-6 sm:p-8">
      <h1 className="mb-0">Entrar</h1>
      <p className="text-sm text-suave">
        Contas de teste: ana@exemplo.com (Aurora Tech), bruno@exemplo.com (Nuvem Rosa) e
        carla@exemplo.com (candidata). Senha de todas: leque1234.
      </p>
      {/* useSearchParams pede um Suspense em volta numa página estática. */}
      <Suspense>
        <FormularioDeEntrar />
      </Suspense>
      <p>
        Ainda não tem conta? <Link href="/cadastro">Crie uma</Link>.
      </p>
    </section>
  );
}
