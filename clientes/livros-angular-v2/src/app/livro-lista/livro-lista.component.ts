import { Component, OnInit } from '@angular/core';
import { Livro, LivroService, editoras } from '../services/livro.service';

@Component({
  selector: 'app-livro-lista',
  templateUrl: './livro-lista.component.html',
  //styleUrls: ['./livro-lista.component.css']  // ou remova se não tiver
})
export class LivroListaComponent implements OnInit {
  livros: Livro[] = [];

  constructor(private livroService: LivroService) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar(): void {
    this.livroService.listar().subscribe(livros => {
      this.livros = livros;
    });
  }

  excluir(id: string | undefined): void {
    if (!id) return;
    this.livroService.excluir(id).subscribe(() => {
      this.carregar();
    });
  }

  getNomeEditora(cod: number): string {
    const editora = editoras.find(e => e.codEditora === cod);
    return editora ? editora.nome : 'Desconhecida';
  }
}
