"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function MenuLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  // Ativo também nas subpáginas: em /vagas/1, "Vagas" continua aceso.
  const caminho = usePathname();
  const ativo = caminho === href || caminho.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      // O estilo sai do atributo, não de um ternário de classes:
      // o mesmo aria-current que o leitor de tela lê pinta o link.
      className="border-b-2 border-transparent py-1 font-medium text-cabecalho-suave no-underline hover:text-cabecalho-texto hover:no-underline aria-[current=page]:border-cabecalho-texto aria-[current=page]:text-cabecalho-texto"
      aria-current={ativo ? "page" : undefined}
    >
      {children}
    </Link>
  );
}
