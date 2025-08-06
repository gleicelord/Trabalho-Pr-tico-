import { useEffect, useState } from 'react';
import { obterLivros, excluirLivro, editoras } from '../controle/ControleLivros';
import Livro from '../model/Livro';
import Link from 'next/link';

export default function LivroLista() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [carregado, setCarregado] = useState(false);

  useEffect(() => {
    obterLivros().then(setLivros);
  }, [carregado]);

  const excluir = (codigo: string) => {
    excluirLivro(codigo).then(() => setCarregado(!carregado));
  };

  return (
    <main className="container">
      <h1 className="titulo">Catálogo de Livros</h1>

      <table className="tabela">
        <thead>
          <tr>
            <th>Título</th>
            <th>Resumo</th>
            <th>Editora</th>
            <th>Autores</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {livros.map((livro) => (
            <tr key={livro.codigo}>
              <td>{livro.titulo}</td>
              <td>{livro.resumo}</td>
              <td>{editoras.find(e => e.codEditora === livro.codEditora)?.nome}</td>
              <td>
                <ul>
                  {Array.isArray(livro.autores) ? (
                    livro.autores.map((autor, index) => <li key={index}>{autor}</li>)
                  ) : (
                    <li>Nenhum autor</li>
                  )}
                </ul>
              </td>
              <td>
                <button onClick={() => excluir(livro.codigo)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
