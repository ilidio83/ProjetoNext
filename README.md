# Leque de Vagas · equipe projetonext

Mural de vagas de entrada em tecnologia para quem está migrando de carreira: empresas publicam vagas, e quem está começando encontra e se candidata. Projeto da disciplina Introdução ao Next.js (2026.2).

- **No ar:** https://meuprimeironext-jn1475z1t-eu-d7e3.vercel.app
- **Os dados:** API do Leque de Vagas, equipe `projetonext` (`https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/projetonext`). Documentação em `/api/leque-de-vagas/docs`.

## A equipe

Ilidio Santana de Souza Neto, Arthur Cursino, Diego Hardman e Gabrielle Pereira Palucci.

| Pessoa | Frente | O que carrega |
|---|---|---|
| NOME | 1 · Vaga | publicar, editar, apagar e desarquivar vaga; `CardDeVaga`, `/vagas/[id]`, `DescricaoDaVaga` |
| NOME | 2 · Empresa | página e perfil da empresa (`/empresas/[slug]`, `/empresas/[slug]/editar`), abas, painel da empresa |
| NOME | 3 · Pessoa e candidatura | entrar, cadastro, candidatura, candidaturas no painel, apagar a conta |
| NOME | 4 · Busca e números | mural, filtros na URL, números, arquivar, desistir da candidatura |

## Rodar na sua máquina

Precisa de Node 20 ou mais novo.

```bash
git clone https://github.com/ilidio83/ProjetoNext.git
cd ProjetoNext
npm ci
cp .env.example .env.local   # e preencha o AUTH_SECRET
npm run dev
```

Para gerar o `AUTH_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

O segredo fica fora do Git (no `.env.local`). Na Vercel ele mora em Settings → Environment Variables, com outro valor, e é a única variável de lá. Não há banco local: os dados vêm da API do curso.

Abra <http://localhost:3000> e entre com uma conta de teste (senha `leque1234` em todas), ou crie uma em `/cadastro`:

| Conta | Papel |
|---|---|
| `ana@exemplo.com` | empresa, publica pela Aurora Tech |
| `bruno@exemplo.com` | empresa, publica pela Nuvem Rosa |
| `carla@exemplo.com` | candidata |

## As regras de negócio

As regras moram em `lib/permissoes.ts` (detalhe em [PERMISSOES.md](PERMISSOES.md)). A tela usa a função para decidir o que mostrar, e a Server Action usa a mesma função para decidir se grava. A API não tem login: quem barra é o site.

1. Só conta de empresa publica vaga, e só pela própria empresa (a empresa sai da sessão, não do formulário).
2. Só quem publicou edita, arquiva, desarquiva e apaga a vaga.
3. Só candidata se candidata, e nome e e-mail saem da conta.
4. Só a própria candidata desiste da candidatura dela.
5. Quem publicou vagas só apaga a conta depois de apagar as vagas.

## Rotas

| Rota | Tipo | O que é |
|---|---|---|
| `/` | ○ | Início com os números do catálogo |
| `/vagas` | ○ | Mural com busca e filtros |
| `/vagas/[id]` | ● | Uma vaga (pré-gerada com `generateStaticParams`) |
| `/vagas/nova` | ƒ | Publicar vaga (empresa) |
| `/vagas/[id]/editar` | ƒ | Editar e apagar (só quem publicou) |
| `/empresas` | ○ | Lista de empresas |
| `/empresas/[slug]` | ● | Perfil da empresa com abas |
| `/empresas/[slug]/editar` | ƒ | Editar o perfil (só quem fala pela empresa) |
| `/entrar` | ○ | Login |
| `/cadastro` | ○ | Criar conta (sempre como candidata) |
| `/painel` | ƒ | Painel da pessoa logada |
| `/sobre`, `/termos`, `/privacidade` | ○ | Institucional (`/termos` e `/privacidade` no route group `(institucional)`) |

Só quatro rotas são dinâmicas (ƒ): as que precisam saber quem está logado. O cabeçalho não chama `auth()`, senão o site inteiro viraria ƒ.

## O design do projeto

Identidade corporativa: azul-marinho com cinzas-ardósia, fonte IBM Plex Sans (servida pelo próprio site com `next/font`). Tailwind 4 configurado no CSS (`app/globals.css`, `@theme`), sem `tailwind.config.js`. Nenhum componente usa hexadecimal nem classe de paleta: só estes tokens. O tema segue o sistema (`prefers-color-scheme`), sem JavaScript e sem cookie. Todos os pares de texto e fundo passam de 4,5:1, e borda de campo e foco passam de 3:1, nos dois temas.

| Token | Para quê | Claro | Escuro |
|---|---|---|---|
| `fundo` | fundo da página | `#f5f7fa` | `#0b1220` |
| `cartao` | cartões, formulários, campos | `#ffffff` | `#111a2b` |
| `superficie` | hover, esqueleto | `#e9eef5` | `#18233a` |
| `borda` | borda decorativa | `#d9e0ea` | `#24324d` |
| `borda-campo` | borda de campo (3:1) | `#6b7a90` | `#7a8aa5` |
| `principal` | texto | `#0f1e33` | `#e8edf5` |
| `suave` | texto secundário | `#4a5a70` | `#a3b1c6` |
| `marca` | botão principal, links, destaques | `#0b3d91` | `#8ab4ff` |
| `marca-texto` | texto sobre a marca | `#ffffff` | `#0b1220` |
| `marca-suave` | fundo das etiquetas | `#e6eefb` | `#16264a` |
| `sucesso` | texto de sucesso | `#146c43` | `#86efac` |
| `sucesso-fundo` | fundo de sucesso | `#e3f4ea` | `#0f3a25` |
| `erro` | erro | `#b42318` | `#fca5a5` |
| `foco` | anel de foco | `#1d4ed8` | `#93c5fd` |
| `cabecalho` | faixa do cabeçalho | `#0b2447` | `#070d1a` |
| `cabecalho-texto` | texto do cabeçalho | `#ffffff` | `#e8edf5` |
| `cabecalho-suave` | links do cabeçalho | `#b9c6dc` | `#a3b1c6` |

Componentes de base em `components/ui/`: `Botao` (variantes `principal`, `secundario`, `perigo`), `Campo` e `AreaDeTexto` (rótulo, `aria-invalid` e `aria-describedby` ligados ao erro). Também `Logo`, `Etiqueta` e `SeloIniciante`. Estados visuais saem dos atributos (`aria-current:`, `aria-pressed:`, `aria-selected:`, `group-aria-expanded:`, `motion-safe:`), não de ternários de classe.

## O estado do projeto

| Frente | Componentes de cliente | O que NÃO vai para o estado |
|---|---|---|
| 1 | `DescricaoDaVaga` (`aberta`), `BotaoCopiarLink` (`copiado`), `FormularioDeVaga` (`useActionState`) | o texto cortado: é calculado de `aberta` |
| 2 | `AbasDaEmpresa` (`aba`), formulário do perfil (`useActionState`) | as vagas da empresa: filtradas pela API (`/empresas/{slug}/vagas`) |
| 3 | `FormularioDeCandidatura`, formulário do cadastro (`useActionState`) | nome e e-mail: saem da conta, não do formulário |
| 4 | `MuralDeVagas` (lê `useSearchParams`) | os filtros: moram na URL; `visiveis` é derivado dela |

## Decisões

### Frente 1
- **Um `FormularioDeVaga` para publicar e editar.** Muda a ação, o botão e os valores iniciais. Descartado: dois formulários quase iguais que iam divergir.
- **A empresa sai da sessão, não do formulário.** `EsquemaDaVaga` não tem `empresaSlug`; a ação usa `quem.empresaSlug`. Um campo escondido colado pelo DevTools é ignorado.
- **PUT para editar, PATCH para arquivar.** Editar troca a vaga inteira; arquivar muda um campo só.
- **O id de editar e apagar vai por `.bind`**, não por campo escondido. Mesmo assim a ação busca a vaga e confere o dono, porque `.bind` não é tranca.
- **`/vagas/[id]` estática (●)** com `generateStaticParams`; `updateTag("vagas")` depois de cada escrita renova as páginas.
- **O Zod repete os limites da API e às vezes é mais rígido** (descrição com 80 caracteres, não 20). Nunca mais frouxo: assim a pessoa vê o erro sem ida à API. Se a API recusar mesmo assim, a recusa volta para o formulário com o que a pessoa digitou.

### Frente 2
- **Editar e Apagar ficam no painel, não na página pública.** Assim `/empresas/[slug]` e `/vagas/[id]` continuam estáticas (●); só o painel lê a sessão.
- **O slug vai por `.bind`** e não é campo do esquema: o slug liga empresa e vagas, e deixá-lo editável quebraria a listagem em silêncio.
- **A regra vem antes do Zod.** Quem não fala pela empresa nem tem os dados lidos.
- **O site precisa começar com `https://`**, como a API exige. `z.url()` sozinho aceitaria `http://`, então o esquema tem também `startsWith("https://")`.
- **Abas no padrão WAI-ARIA** (`tablist`, setas, `tabIndex` 0/-1), com o visual saindo de `aria-selected:`.

### Frente 3
- **A senha é conferida pela API** (`POST /sessoes`). O site nunca guarda nem vê o hash.
- **Duas trancas:** o `proxy.ts` barra quem não tem sessão; a ação confere o papel. Cookie sozinho não é tranca.
- **Nome e e-mail da candidatura saem da conta**, não do formulário. O formulário só manda a vaga e as habilidades.
- **Cadastro sem campo de papel.** Um `papel=empresa` colado pelo DevTools nem é lido: a API cria como candidata.
- **`signOut` por último** em "apagar a conta": ele redireciona, e nada depois dele roda.

### Frente 4
- **Filtros na URL (`searchParams`), não em `useState`.** O link copiado abre a mesma lista, e o voltar do navegador funciona. Quem lê a URL é o `MuralDeVagas` (cliente), então `/vagas` continua estática (○).
- **`window.history.replaceState`** em vez de `router.push`: cada letra digitada não vira uma entrada no histórico, e o Next sincroniza o `useSearchParams`.
- **Busca sem acento:** "junior" acha "Júnior" (`normalize("NFD")`).
- **Números de `GET /numeros`** com a etiqueta `"vagas"`: publicar ou arquivar atualiza os números junto.
- **Arquivar mora no painel, não no mural:** só o dono vê o botão, e a ação confere o dono de novo.

## O que quebrou no caminho

- **Equipe:** a pasta `app/empresas/[slung]` (com erro de digitação) foi renomeada para `[slug]`, mas o código continuava lendo `params.slung`, e todas as empresas davam 404. Descobrimos revisando a página; resolvemos trocando a chave em `params` e em `generateStaticParams`.
- **Frentes 1 e 2:** a primeira versão dos esquemas deixava passar o que a API recusava (título com mais de 120 letras, nome de empresa com mais de 80, site com `http://`). A API barrava, então nada quebrava no banco, mas o Zod estava mais frouxo que a API. Descobrimos relendo a regra do curso (o Zod pode ser mais rígido que a API, nunca mais frouxo); resolvemos repetindo os limites da API no Zod.

## O que ficou de fora

- **Verificação com axe:** o contraste dos tokens foi calculado à mão (todos passam de 4,5:1 nos dois temas), mas a varredura com a extensão axe ainda não foi feita.
- **Importar os nossos dados pelo `POST /importar`:** usamos os dados de exemplo que a API já traz para a equipe.
- **A rota `app/api/empresas/[slug]` da aula 06:** saiu junto com o Prisma. Quem precisa dos dados de fora do site lê direto a API do curso.
