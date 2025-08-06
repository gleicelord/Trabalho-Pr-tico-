import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { editoras, incluirLivro } from './controle/ControleLivros';
import Livro from './model/livro';


function LivroDados() {
  const [titulo, setTitulo] = useState('');
  const [resumo, setResumo] = useState('');
  const [autores, setAutores] = useState('');
  const [codEditora, setCodEditora] = useState(1);

  const navigate = useNavigate();

  const tratarFormulario = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const novoLivro = new Livro(
      codEditora,
      titulo,
      resumo,
      autores.split(',').map(a => a.trim())
    );

    incluirLivro(novoLivro).then(ok => {
      if (ok) {
        alert('Livro incluído com sucesso!');
        navigate('/');
      } else {
        alert('Erro ao incluir livro.');
      }
    });
  };

  return (
    <main className="container">

      <h1 className="titulo">Dados do Livro</h1>
      <form onSubmit={tratarFormulario}>
        <div>
          <label>Título:</label>
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </div>
        <div>
          <label>Resumo:</label>
          <textarea value={resumo} onChange={(e) => setResumo(e.target.value)} required />
        </div>
        <div>
          <label>Autores (separados por vírgula):</label>
          <input value={autores} onChange={(e) => setAutores(e.target.value)} required />
        </div>
        <div>
          <label>Editora:</label>
          <select value={codEditora} onChange={(e) => setCodEditora(Number(e.target.value))}>
            {editoras.map((editora: { codEditora: number; nome: string }) => (
              <option key={editora.codEditora} value={editora.codEditora}>
                {editora.nome}
              </option>
            ))}
          </select>
        </div>
        <button type="submit">Salvar</button>
      </form>
    </main>
  );
}

export default LivroDados;
