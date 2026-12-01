import type { Metadata } from "next";
import Link from "next/link";
import FormularioDeCadastro from "./formulario";

export const metadata: Metadata = {
  title: "Criar conta · Leque de Vagas",
};

export default function PaginaDeCadastro() {
  return (
    <section className="mx-auto grid w-full max-w-md gap-4 rounded-lg border border-borda bg-cartao p-6 sm:p-8">
      <h1 className="mb-0">Criar conta</h1>
      <p className="text-suave">
        Para se candidatar às vagas. Já tem conta? <Link href="/entrar">Entre</Link>.
      </p>
      <FormularioDeCadastro />
    </section>
  );
}
