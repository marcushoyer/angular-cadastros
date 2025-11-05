// src/app/services/pessoa.service.ts

import { Injectable } from '@angular/core';
// Importa o modelo que acabamos de criar
import { Pessoa } from '../models/pessoa'; 

@Injectable({
  providedIn: 'root'
})
export class PessoaService {
  // Array para armazenar as pessoas (simula um banco de dados)
  private pessoas: Pessoa[] = [
    // Dados de exemplo para iniciar a lista
    { id: 1, nome: 'Alice Silva', idade: 25, email: 'alice@exemplo.com' },
    { id: 2, nome: 'Bruno Costa', idade: 30, email: 'bruno@exemplo.com' }
  ];

  // Variável para gerar o próximo ID sequencial
  private nextId = 3;

  constructor() { }

  /**
   * Retorna a lista completa de pessoas.
   */
  listar(): Pessoa[] {
    return this.pessoas;
  }

  /**
   * Adiciona uma nova pessoa à lista.
   * @param novaPessoa A pessoa a ser adicionada (sem o ID, que será gerado).
   */
  adicionar(novaPessoa: Omit<Pessoa, 'id'>): void {
    const pessoaComId: Pessoa = {
      ...novaPessoa,
      id: this.nextId++ // Gera e incrementa o próximo ID
    };
    this.pessoas.push(pessoaComId);
    console.log('Pessoa adicionada:', pessoaComId);
  }

  /**
   * Busca uma pessoa pelo seu ID.
   * @param id O ID da pessoa.
   */
  buscarPorId(id: number): Pessoa | undefined {
    return this.pessoas.find(p => p.id === id);
  }

  /**
   * Atualiza os dados de uma pessoa existente.
   * @param pessoaAtualizada Os dados completos da pessoa, incluindo o ID.
   */
  atualizar(pessoaAtualizada: Pessoa): void {
    const index = this.pessoas.findIndex(p => p.id === pessoaAtualizada.id);

    if (index !== -1) {
      this.pessoas[index] = pessoaAtualizada;
      console.log('Pessoa atualizada:', pessoaAtualizada);
    } else {
      console.warn(`Pessoa com ID ${pessoaAtualizada.id} não encontrada para atualização.`);
    }
  }

  /**
   * Remove uma pessoa da lista pelo seu ID.
   * @param id O ID da pessoa a ser removida.
   */
  excluir(id: number): void {
    const initialLength = this.pessoas.length;
    // Filtra a lista, mantendo apenas as pessoas com ID diferente do ID fornecido
    this.pessoas = this.pessoas.filter(p => p.id !== id);

    if (this.pessoas.length < initialLength) {
      console.log(`Pessoa com ID ${id} excluída.`);
    } else {
       console.warn(`Pessoa com ID ${id} não encontrada para exclusão.`);
    }
  }
}