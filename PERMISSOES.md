# Permissões

Uma linha por verbo. Cada linha é uma função em `lib/permissoes.ts`, chamada pela tela (para decidir o que mostrar) e de novo pela Server Action (para decidir se grava). O `proxy.ts` só barra quem não tem sessão; ele não sabe de papel nem de dono.

| Verbo | Depende de | Regra | Função | Frente |
|---|---|---|---|---|
| Publicar vaga | papel | só `empresa` com `empresaSlug` | `podePublicar(quem)` | 1 |
| Editar e apagar vaga | dono | `vaga.autorId === quem.id` | `podeEditarVaga(quem, vaga)` | 1 |
| Arquivar e desarquivar | dono | `vaga.autorId === quem.id` | `podeArquivar(quem, vaga)` | 4 e 1 |
| Editar perfil da empresa | papel + qual | `empresa` e `quem.empresaSlug === slug` | `podeEditarEmpresa(quem, slug)` | 2 |
| Candidatar-se | papel | só `candidata` | `podeCandidatar(quem)` | 3 |
| Desistir de candidatura | dono | `candidatura.pessoaId === quem.id` | `podeDesistir(quem, candidatura)` | 4 |
| Apagar a conta | dono | sempre a conta da sessão; nenhum id vem do formulário | (na ação `apagarConta`) | 3 |
| Criar conta | ninguém | sempre como `candidata`; o papel não vem do formulário | (na ação `cadastrar`) | 3 |

Vaga sem dono (`autorId: null`, como as vagas 5 a 11 do exemplo) não é de ninguém: ninguém edita nem arquiva.
