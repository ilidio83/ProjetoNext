# Dados

## De onde vêm

Desde a aula 09 todos os dados (vagas, empresas, contas, candidaturas) moram na API do Leque de Vagas, no endereço da equipe `projetonext`. O Prisma, o SQLite e os arquivos `dados/` e `data/` saíram do projeto. Nenhuma página mudou com a troca: só `lib/api.ts`.

## Regras de `lib/api.ts`

- Todo acesso à API passa por dois ajudantes: `ler` (GET com cache de 60 s e uma etiqueta) e `gravar` (POST, PUT, PATCH, DELETE, sem cache). Nenhum outro `fetch` para a API no projeto.
- Etiquetas: `"vagas"` (vagas e números), `"empresas"`, `"candidaturas"`. Depois de gravar, a Server Action chama `updateTag` da etiqueta que mudou.
- Recusa da API (4xx) volta como valor `{ ok: false, erros, mensagem }` para a ação devolver ao formulário. Falha (5xx) vira exceção e cai no `error.tsx` mais próximo.
- Cada frente mexe só nas funções da sua seção do arquivo.

## Tipos

- `lib/tipos.ts` descreve o que a API devolve. Datas chegam como texto ISO (`publicadaEm`, `enviadaEm`), não como `Date`.
- `VagaNova` é o que o site manda: sem `id`, `empresa`, `publicadaEm`, `arquivada` e `autorId`, que a API preenche.
- O `autorId` só vai no POST. No PUT a API mantém o dono original.

## Sessão

- O cookie do Auth.js guarda só o id da pessoa. `usuarioAtual()` (`lib/sessao.ts`) busca a pessoa na API a cada pedido, sem cache, para o papel e a empresa nunca estarem desatualizados.
- A senha é conferida pela API (`POST /sessoes`). O site nunca vê nem guarda o hash.
