import Link from "next/link";
import Logo from "./Logo";
import MenuLink from "./MenuLink";

// O cabeçalho NÃO chama auth(): ele está em todas as páginas, e ler a
// sessão aqui deixaria o site inteiro dinâmico (ƒ). "Painel" é um link
// comum; sem sessão, o proxy.ts manda para /entrar.
export default function Cabecalho() {
  return (
    <header className="bg-cabecalho text-cabecalho-texto">
      <div className="mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-4 py-4">
        <Logo />
        <nav aria-label="Principal" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
          <MenuLink href="/vagas">Vagas</MenuLink>
          <MenuLink href="/empresas">Empresas</MenuLink>
          <MenuLink href="/sobre">Sobre</MenuLink>
          <Link
            href="/painel"
            className="rounded-md border border-cabecalho-suave px-3 py-1.5 font-medium text-cabecalho-texto no-underline hover:bg-cabecalho-texto hover:text-cabecalho hover:no-underline motion-safe:transition"
          >
            Painel
          </Link>
        </nav>
      </div>
    </header>
  );
}
