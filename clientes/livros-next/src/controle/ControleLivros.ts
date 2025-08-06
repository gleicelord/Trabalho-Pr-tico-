import Livro from '../model/Livro';

const baseURL = 'http://localhost:3030/livros';

interface LivroMongo {
  _id: string;
  codEditora: number;
  titulo: string;
  resumo: string;
  autores: string[];
}

export const obterLivros = async (): Promise<Livro[]> => {
  const response = await fetch(baseURL);
  const dados: LivroMongo[] = await response.json();
  return dados.map((livro) => ({
    codigo: livro._id,
    codEditora: livro.codEditora,
    titulo: livro.titulo,
    resumo: livro.resumo,
    autores: livro.autores,
  }));
};

export const incluirLivro = async (livro: Livro): Promise<boolean> => {
  const response = await fetch(baseURL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(livro),
  });
  return response.ok;
};

export const excluirLivro = async (codigo: string): Promise<boolean> => {
  const response = await fetch(`${baseURL}/${codigo}`, {
    method: 'DELETE',
  });
  return response.ok;
};
export interface Editora {
  codEditora: number;
  nome: string;
}

export const editoras: Editora[] = [
  { codEditora: 1, nome: 'Alta Books' },
  { codEditora: 2, nome: 'Pearson' },
  { codEditora: 3, nome: 'O\'Reilly' },
  { codEditora: 4, nome: 'HarperCollins' }
];

export function getNomeEditora(cod: number): string {
  const editora = editoras.find(e => e.codEditora === cod);
  return editora ? editora.nome : 'Desconhecida';
}
