import Link from "next/link";

// A marca: um leque de três hastes num quadrado. Desenhada em SVG com
// currentColor, então segue o token de cor de quem a usa.
export default function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5 font-semibold tracking-tight text-cabecalho-texto no-underline hover:no-underline"
    >
      <svg aria-hidden="true" viewBox="0 0 32 32" className="size-8">
        <rect x="1" y="1" width="30" height="30" rx="6" fill="none" stroke="currentColor" strokeWidth="2" />
        <path
          d="M16 24 L9 11 M16 24 L16 9 M16 24 L23 11"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
      <span className="text-lg">Leque de Vagas</span>
    </Link>
  );
}
