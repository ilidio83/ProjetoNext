import type { Quem } from "@/lib/sessao";
import type { Candidatura, Vaga } from "@/lib/tipos";

// Uma função por verbo (ver PERMISSOES.md). A tela usa para decidir o que
// mostrar; a Server Action usa de novo antes de gravar. A tela é conforto,
// a ação é a tranca: um formulário editado no DevTools passa pela tela,
// não passa pela ação.

// ─── FRENTE 1 ──────────────────────────────────────────────────────────
// Publicar depende do PAPEL: só quem fala por uma empresa.
// O retorno é um predicado: depois do `if`, o TypeScript sabe que
// quem.empresaSlug é string, e a ação usa esse valor (não o do formulário).
export function podePublicar(
  quem: Quem | null,
): quem is Quem & { empresaSlug: string } {
  return quem?.papel === "empresa" && Boolean(quem.empresaSlug);
}

// Editar e apagar dependem do DONO: só quem publicou.
export function podeEditarVaga(quem: Quem | null, vaga: Pick<Vaga, "autorId">): boolean {
  return podeArquivar(quem, vaga);
}

// ─── FRENTE 2 ──────────────────────────────────────────────────────────
// Editar o perfil depende do PAPEL e de QUAL empresa: só quem fala por ela.
export function podeEditarEmpresa(quem: Quem | null, slug: string): boolean {
  return quem?.papel === "empresa" && quem.empresaSlug === slug;
}

// ─── FRENTE 3 ──────────────────────────────────────────────────────────
// Candidatar-se depende do PAPEL: quem publica por uma empresa não se
// candidata. Predicado: depois do `if`, quem não é null.
export function podeCandidatar(quem: Quem | null): quem is Quem {
  return quem?.papel === "candidata";
}

// ─── FRENTE 4 ──────────────────────────────────────────────────────────
// Arquivar (e desarquivar) também é do dono. Vaga sem dono (autorId null)
// não é de ninguém, então ninguém arquiva.
export function podeArquivar(quem: Quem | null, vaga: Pick<Vaga, "autorId">): boolean {
  return quem !== null && vaga.autorId !== null && vaga.autorId === quem.id;
}

// Desistir é do DONO da candidatura.
export function podeDesistir(
  quem: Quem | null,
  candidatura: Pick<Candidatura, "pessoaId">,
): boolean {
  return quem !== null && candidatura.pessoaId !== null && candidatura.pessoaId === quem.id;
}
