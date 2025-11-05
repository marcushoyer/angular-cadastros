import { Component, OnInit } from '@angular/core';
import { Pessoa } from '../../models/pessoa'; // Importa o modelo de dados
import { PessoaService } from '../../services/pessoa.service'; // Importa o serviço
import { Router, RouterModule } from '@angular/router'; // Importa funcionalidades de rota
import { CommonModule } from '@angular/common'; // Importa *ngFor e *ngIf

@Component({
  selector: 'app-pessoa-list',
  standalone: true,
  // ESTAS IMPORTS são essenciais para *ngFor, *ngIf e [routerLink]
  imports: [CommonModule, RouterModule], 
  templateUrl: './pessoa-list.component.html',
  styleUrls: ['./pessoa-list.component.css']
})
// Esta é a classe COMPONENTE que o arquivo de rotas (app.routes.ts) espera importar.
export class PessoaListComponent implements OnInit { 
  
  // Array que armazenará a lista de pessoas para o template HTML
  pessoas: Pessoa[] = [];

  // 1. O Serviço e o Router são injetados no construtor
  constructor(
    private pessoaService: PessoaService,
    private router: Router
  ) {}

  // 2. O ngOnInit garante que a lista seja carregada ao iniciar o componente
  ngOnInit(): void {
    this.carregarPessoas();
  }

  /**
   * Obtém a lista de pessoas do serviço (Alice e Bruno).
   */
  carregarPessoas(): void {
    this.pessoas = this.pessoaService.listar();
  }

  /**
   * Navega para a tela de edição.
   */
  editarPessoa(id: number): void {
    this.router.navigate(['/pessoas/editar', id]);
  }

  /**
   * Exclui uma pessoa e recarrega a lista.
   */
  excluirPessoa(id: number): void {
    if (confirm('Tem certeza que deseja excluir esta pessoa?')) {
      this.pessoaService.excluir(id);
      this.carregarPessoas();
    }
  }
}