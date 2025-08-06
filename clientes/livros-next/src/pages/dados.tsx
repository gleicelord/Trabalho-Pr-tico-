import { useState } from 'react';
import { useRouter } from 'next/router';
import Livro from '../model/Livro';
import { editoras, incluirLivro } from '../controle/ControleLivros';

export default function LivroDados() {
  const [titulo, setTitulo] = useState('');
  const [resumo, setResumo] = useState('');
  const [autores, setAutores] = useState('');
  const [codEditora, setCodEditora] = useState(1);
  const router = useRouter();

  const tratarEnvio = (e: React.FormEvent) => {
    e.preventDefault();
    const novoLivro = new Livro(
      codEditora,
      titulo,
      resumo,
      autores.split(',').map(a => a.trim())
    );

    incluirLivro(novoLivro).then(ok => {
      if (ok) router.push('/');
      else alert('Erro ao incluir livro');
    });
  };

  return (
    <main className="container">
      {/* Menu */}
      <nav className="menu">
        <a href="/" className="menu-link">Catálogo</a>
        <a href="/dados" className="menu-link">Novo</a>
      </nav>

      <h1 className="titulo">Cadastro de Livro</h1>
      <form onSubmit={tratarEnvio} className="formulario">
        <div>
          <label>Título: </label>
          <input value={titulo} onChange={(e) => setTitulo(e.target.value)} required />
        </div>
        <div>
          <label>Resumo: </label>
          <textarea value={resumo} onChange={(e) => setResumo(e.target.value)} required />
        </div>
        <div>
          <label>Autores (separados por vírgula): </label>
          <input value={autores} onChange={(e) => setAutores(e.target.value)} required />
        </div>
        <div>
          <label>Editora: </label>
          <select value={codEditora} onChange={(e) => setCodEditora(Number(e.target.value))}>
            {editoras.map(e => (
              <option key={e.codEditora} value={e.codEditora}>{e.nome}</option>
            ))}
          </select>
        </div>
        <button type="submit">Salvar</button>
      </form>
    </main>
  );
}
