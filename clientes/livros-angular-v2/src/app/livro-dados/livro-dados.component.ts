import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Livro, LivroService, editoras, Editora } from '../services/livro.service';

@Component({
  selector: 'app-livro-dados',
  templateUrl: './livro-dados.component.html'
})
export class LivroDadosComponent {
  titulo = '';
  resumo = '';
  autores = '';
  codEditora = 1;
  editoras: Editora[] = editoras;

  constructor(private livroService: LivroService, private router: Router) {}

  salvar(): void {
    const novoLivro: Livro = {
      titulo: this.titulo,
      resumo: this.resumo,
      autores: this.autores.split(',').map(a => a.trim()),
      codEditora: this.codEditora
    };

    this.livroService.incluir(novoLivro).subscribe(() => {
      this.router.navigate(['/']);
    });
  }
}
