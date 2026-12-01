import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { conferirLogin } from "@/lib/api";

// A sessão é um cookie cifrado com AUTH_SECRET que guarda SÓ o id.
// Nome, papel e empresa são lidos da API a cada pedido (lib/sessao.ts):
// se a pessoa mudar de papel ou apagar a conta, o cookie não mente.
export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Credentials({
      credentials: { email: {}, senha: {} },
      async authorize(credenciais) {
        const email = String(credenciais?.email ?? "");
        const senha = String(credenciais?.senha ?? "");
        if (!email || !senha) return null;

        const pessoa = await conferirLogin(email, senha);
        return pessoa ? { id: pessoa.id } : null;
      },
    }),
  ],
  pages: { signIn: "/entrar" },
  callbacks: {
    session({ session, token }) {
      if (token.sub) session.user.id = token.sub;
      return session;
    },
  },
});
