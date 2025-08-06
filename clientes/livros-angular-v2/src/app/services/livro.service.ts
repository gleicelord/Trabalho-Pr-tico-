import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Livro {
  _id?: string;
  titulo: string;
  resumo: string;
  autores: string[];
  codEditora: number;
}

export interface Editora {
  codEditora: number;
  nome: string;
}

export const editoras: Editora[] = [
  { codEditora: 1, nome: 'Alta Books' },
  { codEditora: 2, nome: 'Pearson' },
  { codEditora: 3, nome: 'Saraiva' },
  { codEditora: 4, nome: 'HarperCollins' }
];

@Injectable({
  providedIn: 'root'
})
export class LivroService {
  private baseURL = 'http://localhost:3030/livros';

  constructor(private http: HttpClient) {}

  listar(): Observable<Livro[]> {
    return this.http.get<Livro[]>(this.baseURL);
  }

  incluir(livro: Livro): Observable<any> {
    return this.http.post(this.baseURL, livro);
  }

  excluir(id: string): Observable<any> {
    return this.http.delete(`${this.baseURL}/${id}`);
  }
}
