import { z } from "zod";

// ─── FRENTE 1 ──────────────────────────────────────────────────────────
// Repare no que NÃO está aqui: a empresa. Ela sai da sessão de quem
// publica (quem.empresaSlug), não do formulário. Um <input hidden> com
// outra empresa, colado pelo DevTools, é simplesmente ignorado.
// A regra da equipe: o Zod pode ser MAIS rígido que a API, nunca mais
// frouxo. Os limites abaixo repetem os da API (manual, seção Vagas), e a
// descrição pede mais que a API (80 em vez de 20).
export const EsquemaDaVaga = z.object({
  titulo:      z.string().trim()
                .min(5, "O título precisa de pelo menos 5 letras.")
                .max(120, "Escreva no máximo 120 caracteres."),
  area:        z.string().min(1, "Escolha a área.").max(40, "Escreva no máximo 40 caracteres."),
  senioridade: z.string().min(1, "Escolha a senioridade.").max(40, "Escreva no máximo 40 caracteres."),
  local:       z.string().trim()
                .min(1, "Diga onde é: remoto, híbrido ou a cidade.")
                .max(60, "Escreva no máximo 60 caracteres."),
  descricao:   z.string()
                .min(80, "Descreva a vaga em pelo menos 80 caracteres.")
                .max(2000, "Passou de 2000 caracteres."),

  // O CHECKBOX. Desmarcado, a chave NÃO CHEGA — não vem `false`, não vem
  // string vazia: não vem nada. Marcado, vale o texto "on". Por isso o
  // par .optional() + .transform(), e não z.boolean().
  aceitaIniciante: z.literal("on").optional().transform((v) => v === "on"),
});

// ─── FRENTE 2 ──────────────────────────────────────────────────────────
// Repare no que NÃO está aqui: o slug. Ele é a chave que liga vaga e
// empresa; deixá-lo editável quebra a listagem da empresa em silêncio.
// Campo que não pode mudar não entra no esquema — assim, se alguém mandar
// um slug no POST, ele é simplesmente ignorado.
export const EsquemaDaEmpresa = z.object({
  nome:  z.string().trim()
          .min(2, "O nome não pode ficar em branco.")
          .max(80, "Escreva no máximo 80 caracteres."),
  sobre: z.string()
          .min(40, "Conte um pouco mais: pelo menos 40 caracteres.")
          .max(600, "Passou de 600 caracteres."),
  // A API só aceita https://. z.url() sozinho deixaria passar http://.
  site:  z.string()
          .url("Precisa ser um endereço completo, com https://.")
          .startsWith("https://", "Precisa ser um endereço completo, com https://."),
});

// ─── FRENTE 3 ──────────────────────────────────────────────────────────
// Sem nome e sem e-mail: os dois saem da conta de quem está logado.
// `habilidades` chega de vários checkboxes com o mesmo name, lido com
// dados.getAll("habilidades").
export const EsquemaDaCandidatura = z.object({
  vagaId:      z.string().min(1, "Vaga não informada."),
  habilidades: z.array(z.string().min(1)).min(1, "Escolha ao menos uma habilidade.").max(20),
});

// Sem campo de papel. Quem cria conta pelo site é sempre candidata: um
// `papel=empresa` colado pelo DevTools nem é lido.
export const EsquemaDoCadastro = z.object({
  nome:  z.string().trim().min(3, "Diga o seu nome completo."),
  email: z.string().trim().email("Esse e-mail não parece válido."),
  senha: z.string()
          .min(8, "A senha precisa ter de 8 a 72 caracteres.")
          .max(72, "A senha precisa ter de 8 a 72 caracteres."),
});

// ─── FRENTE 4 ──────────────────────────────────────────────────────────
// Uma ação que recebe UM campo também valida. Um id vazio ou inventado
// chega igual pelo POST, e é o mesmo caminho de qualquer outro dado.
export const EsquemaDeArquivar = z.object({
  id: z.string().min(1, "Vaga não informada."),
});