import { useEffect, useState } from 'react';
import { obterLivros, excluirLivro, editoras } from './controle/ControleLivros';
import Livro from './model/livro';
import { Link } from 'react-router-dom'; // Se estiver usando React Router

function LivroLista() {
  const [livros, setLivros] = useState<Livro[]>([]);
  const [carregado, setCarregado] = useState<boolean>(false);

  useEffect(() => {
    const carregar = async () => {
      const dados = await obterLivros();
      setLivros(dados);
    };
    carregar();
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
          {livros.map((livro, index) => (
            <tr key={index}>
              <td>{livro.titulo}</td>
              <td>{livro.resumo}</td>
              <td>{editoras.find(e => e.codEditora === livro.codEditora)?.nome || 'Desconhecida'}</td>
              <td>
                <ul>
                  {livro.autores.map((autor, i) => (
                    <li key={i}>{autor}</li>
                  ))}
                </ul>
              </td>
              <td>
                <button className="btn-excluir" onClick={() => excluir(livro.codigo)}>Excluir</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}

export default LivroLista;
