import Link from "next/link";

export default function Rodape() {
  return (
    <footer className="border-t border-borda bg-cartao">
      <div className="mx-auto grid w-full max-w-5xl gap-6 px-4 py-8 text-sm sm:grid-cols-3">
        <div className="grid gap-1">
          <p className="font-semibold">Leque de Vagas</p>
          <p className="text-suave">
            Vagas de entrada em tecnologia para quem está mudando de carreira.
          </p>
        </div>
        <nav aria-label="Navegação do rodapé" className="grid content-start gap-1">
          <p className="font-semibold">Navegar</p>
          <Link href="/vagas">Vagas abertas</Link>
          <Link href="/empresas">Empresas</Link>
          <Link href="/cadastro">Criar conta</Link>
        </nav>
        <nav aria-label="Institucional" className="grid content-start gap-1">
          <p className="font-semibold">Institucional</p>
          <Link href="/sobre">Sobre</Link>
          <Link href="/termos">Termos de uso</Link>
          <Link href="/privacidade">Privacidade</Link>
        </nav>
      </div>
      <p className="border-t border-borda py-4 text-center text-xs text-suave">
        © 2026 Leque de Vagas · Projeto da disciplina Introdução ao Next.js
      </p>
    </footer>
  );
}
