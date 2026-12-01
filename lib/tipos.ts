// Só os tipos. Nenhum dado. Este arquivo não sabe de onde a vaga vem:
// desde a aula 09 ela vem da API do Leque de Vagas, e nada aqui mudou de lugar.

export type Vaga = {
  id: string;
  titulo: string;
  empresa: string;
  empresaSlug: string;
  area: string;
  senioridade: string;
  local: string;
  aceitaIniciante: boolean;
  descricao: string;
  publicadaEm: string; // ISO. Data que atravessa a rede chega como texto.
  arquivada: boolean;
  autorId: string | null; // vagas de exemplo sem dono têm null
};

// O que o formulário manda. id, empresa (o nome), publicadaEm, arquivada
// e autorId quem decide é a API.
export type VagaNova = Pick<
  Vaga,
  "titulo" | "empresaSlug" | "area" | "senioridade" | "local" | "aceitaIniciante" | "descricao"
>;

export type Empresa = {
  slug: string;
  nome: string;
  sobre: string;
  site: string;
};

export type Pessoa = {
  id: string;
  nome: string;
  email: string;
  papel: "candidata" | "empresa";
  empresaSlug: string | null;
};

export type Numeros = {
  total: number;
  aceitamIniciante: number;
  arquivadas: number;
  porArea: Record<string, number>;
  porSenioridade: Record<string, number>;
};

export type Estado = {
  ok: boolean;
  erros: Record<string, string>; // campo → mensagem. UMA por campo.
  valores: Record<string, string>; // o que a pessoa digitou, para devolver preenchido
  mensagem?: string; // recado geral: sucesso, ou falha que não é de campo
};
export const ESTADO_INICIAL: Estado = { ok: false, erros: {}, valores: {} };

export type Candidatura = {
  id: string;
  vagaId: string;
  pessoaId: string | null;
  nome: string;
  email: string;
  habilidades: string[];
  enviadaEm: string; // ISO
};

// O que a API devolve na lista da pessoa. `vaga` é null se ela foi apagada.
export type CandidaturaComVaga = Candidatura & {
  vaga: { id: string; titulo: string; empresa: string } | null;
};
