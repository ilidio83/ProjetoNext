import "server-only";
import type {
  Candidatura,
  CandidaturaComVaga,
  Empresa,
  Numeros,
  Pessoa,
  Vaga,
  VagaNova,
} from "@/lib/tipos";

// O endereço da equipe na API do Leque de Vagas. Não é segredo (quem sabe
// o nome da equipe já consegue ler e gravar), por isso fica no código e
// não no .env: um clone limpo funciona sem configurar nada.
const API =
  "https://aulas.umlequedetecnologia.com.br/api/leque-de-vagas/equipe/projetonext";

// ─── OS DOIS AJUDANTES ─────────────────────────────────────────────────
// Nenhum outro fetch para a API existe no projeto: toda leitura passa por
// `ler`, toda escrita por `gravar`.

// Leitura com cache de 60 s e uma etiqueta. Depois de gravar, a Server
// Action chama updateTag(etiqueta) e a próxima leitura busca de novo.
async function ler<T>(caminho: string, etiqueta: string): Promise<T | undefined> {
  const resposta = await fetch(`${API}${caminho}`, {
    next: { revalidate: 60, tags: [etiqueta] },
  });

  if (resposta.status === 404) return undefined;
  if (!resposta.ok) {
    // Vai para o error.tsx mais próximo. Não engolimos o erro aqui.
    throw new Error(`A API respondeu ${resposta.status} em GET ${caminho}`);
  }
  return resposta.json() as Promise<T>;
}

export type Gravou<T> =
  | { ok: true; dado: T }
  | { ok: false; status: number; erros: Record<string, string>; mensagem: string };

// Escrita. Recusa da API (4xx) volta como valor, para a ação devolver ao
// formulário. Falha da API (5xx) é exceção: vai para o error.tsx.
async function gravar<T>(
  metodo: "POST" | "PUT" | "PATCH" | "DELETE",
  caminho: string,
  corpo?: unknown,
): Promise<Gravou<T>> {
  const resposta = await fetch(`${API}${caminho}`, {
    method: metodo,
    headers: corpo === undefined ? undefined : { "Content-Type": "application/json" },
    body: corpo === undefined ? undefined : JSON.stringify(corpo),
    cache: "no-store",
  });

  if (resposta.status >= 500) {
    throw new Error(`A API respondeu ${resposta.status} em ${metodo} ${caminho}`);
  }

  if (!resposta.ok) {
    const corpoDoErro = (await resposta.json().catch(() => ({}))) as {
      erro?: string;
      campos?: Record<string, string>;
    };
    return {
      ok: false,
      status: resposta.status,
      erros: corpoDoErro.campos ?? {},
      mensagem: corpoDoErro.erro ?? "A API recusou o pedido.",
    };
  }

  if (resposta.status === 204) return { ok: true, dado: null as T };
  return { ok: true, dado: (await resposta.json()) as T };
}

// ─── FRENTE 1: VAGAS ───────────────────────────────────────────────────
export async function listarVagas(): Promise<Vaga[]> {
  return (await ler<Vaga[]>("/vagas", "vagas")) ?? [];
}

export async function buscarVaga(id: string): Promise<Vaga | undefined> {
  return ler<Vaga>(`/vagas/${encodeURIComponent(id)}`, "vagas");
}

export async function listarVagasDoAutor(autorId: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/vagas?autor=${encodeURIComponent(autorId)}`, "vagas")) ?? [];
}

export async function listarArquivadasDoAutor(autorId: string): Promise<Vaga[]> {
  return (
    (await ler<Vaga[]>(
      `/vagas?autor=${encodeURIComponent(autorId)}&arquivada=true`,
      "vagas",
    )) ?? []
  );
}

// O autorId só vai no POST: no PUT a API mantém o dono original.
export async function guardarVaga(vaga: VagaNova, autorId: string) {
  return gravar<Vaga>("POST", "/vagas", { ...vaga, autorId });
}

export async function trocarVaga(id: string, vaga: VagaNova) {
  return gravar<Vaga>("PUT", `/vagas/${encodeURIComponent(id)}`, vaga);
}

export async function apagarVaga(id: string) {
  return gravar<null>("DELETE", `/vagas/${encodeURIComponent(id)}`);
}

export async function arquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: true });
}

export async function desarquivarVaga(id: string) {
  return gravar<Vaga>("PATCH", `/vagas/${encodeURIComponent(id)}`, { arquivada: false });
}

// ─── FRENTE 2: EMPRESAS ────────────────────────────────────────────────
export async function listarEmpresas(): Promise<Empresa[]> {
  return (await ler<Empresa[]>("/empresas", "empresas")) ?? [];
}

export async function buscarEmpresa(slug: string): Promise<Empresa | undefined> {
  return ler<Empresa>(`/empresas/${encodeURIComponent(slug)}`, "empresas");
}

// A API filtra: o site não baixa todas as vagas para mostrar três.
export async function listarVagasDaEmpresa(slug: string): Promise<Vaga[]> {
  return (await ler<Vaga[]>(`/empresas/${encodeURIComponent(slug)}/vagas`, "vagas")) ?? [];
}

// O slug vai no caminho, não no corpo: ele não muda.
export async function guardarEmpresa(slug: string, empresa: Omit<Empresa, "slug">) {
  return gravar<Empresa>("PUT", `/empresas/${encodeURIComponent(slug)}`, empresa);
}

// ─── FRENTE 3: PESSOAS E LOGIN ─────────────────────────────────────────
// A senha é conferida pela API. O site nunca vê nem guarda o hash.
export async function conferirLogin(email: string, senha: string): Promise<Pessoa | null> {
  const resultado = await gravar<Pessoa>("POST", "/sessoes", { email, senha });
  return resultado.ok ? resultado.dado : null;
}

// Sem cache: a sessão guarda só o id, e quem a pessoa é (papel, empresa)
// precisa ser lido na hora. Conta apagada → null → volta para /entrar.
export async function buscarPessoa(id: string): Promise<Pessoa | null> {
  const resposta = await fetch(`${API}/pessoas/${encodeURIComponent(id)}`, {
    cache: "no-store",
  });
  if (resposta.status === 404) return null;
  if (!resposta.ok) throw new Error(`A API respondeu ${resposta.status} em GET /pessoas`);
  return resposta.json() as Promise<Pessoa>;
}

// Sem `papel`: a API cria como candidata. O papel nunca sai de um formulário.
export async function guardarPessoa(pessoa: { nome: string; email: string; senha: string }) {
  return gravar<Pessoa>("POST", "/pessoas", pessoa);
}

// 409 se a pessoa publicou vagas. As candidaturas dela vão junto.
export async function apagarPessoa(id: string) {
  return gravar<null>("DELETE", `/pessoas/${encodeURIComponent(id)}`);
}

export async function guardarCandidatura(
  vagaId: string,
  candidatura: Pick<Candidatura, "nome" | "email" | "habilidades" | "pessoaId">,
) {
  return gravar<Candidatura>("POST", `/vagas/${encodeURIComponent(vagaId)}/candidaturas`, candidatura);
}

export async function listarCandidaturasDe(pessoaId: string): Promise<CandidaturaComVaga[]> {
  return (
    (await ler<CandidaturaComVaga[]>(
      `/pessoas/${encodeURIComponent(pessoaId)}/candidaturas`,
      "candidaturas",
    )) ?? []
  );
}

// A API não manda a contagem junto da vaga: conta a lista.
export async function contarCandidaturas(vagaId: string): Promise<number> {
  const lista = await ler<Candidatura[]>(
    `/vagas/${encodeURIComponent(vagaId)}/candidaturas`,
    "candidaturas",
  );
  return lista?.length ?? 0;
}

// ─── FRENTE 4: CANDIDATURAS (desistir) ─────────────────────────────────
export async function buscarCandidatura(id: string): Promise<CandidaturaComVaga | undefined> {
  return ler<CandidaturaComVaga>(`/candidaturas/${encodeURIComponent(id)}`, "candidaturas");
}

export async function apagarCandidatura(id: string) {
  return gravar<null>("DELETE", `/candidaturas/${encodeURIComponent(id)}`);
}

// ─── FRENTE 4: NÚMEROS ─────────────────────────────────────────────────
// Mesma etiqueta das vagas: arquivou ou publicou, os números mudam junto.
export async function buscarNumeros(): Promise<Numeros> {
  const numeros = await ler<Numeros>("/numeros", "vagas");
  return (
    numeros ?? { total: 0, aceitamIniciante: 0, arquivadas: 0, porArea: {}, porSenioridade: {} }
  );
}
