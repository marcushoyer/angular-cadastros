// src/app/components/pessoa-form/pessoa-form.component.ts

import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms'; // <-- Módulo de Formulários Reativos
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PessoaService } from '../../services/pessoa.service';
import { Pessoa } from '../../models/pessoa';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-pessoa-form',
  standalone: true,
  // ADICIONAR ReactiveFormsModule E Outros Módulos
  imports: [CommonModule, RouterModule, ReactiveFormsModule], 
  templateUrl: './pessoa-form.component.html',
  styleUrls: ['./pessoa-form.component.css']
})
export class PessoaFormComponent implements OnInit {
  // 1. Definição do FormGroup
  pessoaForm!: FormGroup; 
  isEditMode = false;
  pessoaId: number | null = null;
  titulo = 'Cadastrar Nova Pessoa';

  // Injetando as dependências
  constructor(
    private fb: FormBuilder, // Injeta o construtor de formulários
    private pessoaService: PessoaService,
    private router: Router,
    private route: ActivatedRoute // Injeta a rota ativa para obter parâmetros
  ) {}

  ngOnInit(): void {
    // 2. Inicialização do FormGroup com FormBuilder
    this.pessoaForm = this.fb.group({
      nome: ['', [Validators.required, Validators.minLength(3)]],
      idade: [null, [Validators.required, Validators.min(1), Validators.max(120)]],
      email: ['', [Validators.required, Validators.email]],
    });

    // 3. Verifica se estamos em modo de edição
    this.route.paramMap.subscribe(params => {
      const idParam = params.get('id');
      if (idParam) {
        this.pessoaId = +idParam; // Converte string para number
        this.isEditMode = true;
        this.titulo = 'Editar Pessoa';
        this.carregarPessoa(this.pessoaId);
      }
    });
  }

  /**
   * 4. Carrega os dados da pessoa no formulário em modo de edição
   */
  carregarPessoa(id: number): void {
    const pessoa = this.pessoaService.buscarPorId(id);
    if (pessoa) {
      this.pessoaForm.patchValue(pessoa); // Preenche o formulário com os dados
    } else {
      alert('Pessoa não encontrada!');
      this.router.navigate(['/pessoas']);
    }
  }

  /**
   * 5. Lógica de submissão do formulário (Salvar ou Atualizar)
   */
  onSubmit(): void {
    if (this.pessoaForm.valid) {
      const dados: Omit<Pessoa, 'id'> = this.pessoaForm.value;

      if (this.isEditMode && this.pessoaId !== null) {
        // MODO EDIÇÃO: Atualiza a pessoa
        const pessoaAtualizada: Pessoa = {
          id: this.pessoaId,
          ...dados
        };
        this.pessoaService.atualizar(pessoaAtualizada);
        alert('Pessoa atualizada com sucesso!');

      } else {
        // MODO CRIAÇÃO: Adiciona uma nova pessoa
        this.pessoaService.adicionar(dados);
        alert('Pessoa cadastrada com sucesso!');
      }
      
      // Volta para a lista após a operação
      this.router.navigate(['/pessoas']);
    } else {
      // Opcional: Marcar todos os campos como "touched" para exibir erros
      this.pessoaForm.markAllAsTouched();
    }
  }

  // Método auxiliar para fácil acesso aos controles do formulário no template
  get f() {
    return this.pessoaForm.controls;
  }
}