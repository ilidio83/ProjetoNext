// As rotas internas do Auth.js (sessão, CSRF, saída). O site não chama
// estas rotas direto: entrar e sair são Server Actions.
import { handlers } from "@/auth";

export const { GET, POST } = handlers;
