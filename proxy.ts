import { NextResponse } from "next/server";
import { auth } from "@/auth";

// A primeira tranca: sem sessão, nem chega na página. Ela NÃO é a única:
// cookie não é tranca de verdade, e quem decide o que cada pessoa pode
// fazer é a Server Action (lib/permissoes.ts), conferida dentro dela.
export default auth((pedido) => {
  if (!pedido.auth) {
    const entrar = new URL("/entrar", pedido.nextUrl);
    entrar.searchParams.set("de", pedido.nextUrl.pathname);
    return NextResponse.redirect(entrar);
  }
});

export const config = {
  matcher: ["/vagas/nova", "/vagas/:id/editar", "/painel", "/empresas/:slug/editar"],
};
