import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule
  ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  nomeUsuario = '';
  nomeDigitado = '';

  saldo = 0;
  receitas = 0;
  despesas = 0;
  economia = 0;

  movimentacoes: any[] = [];
  receitasSalvas: any[] = [];

  constructor() {}

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      const nomeSalvo = localStorage.getItem('nomeUsuario');
      if (nomeSalvo) {
        this.nomeUsuario = nomeSalvo;
     
        this.carregarReceitas();
      }
    }
  }

  salvarNome() {
    this.nomeUsuario = this.nomeDigitado;
    if (typeof window !== 'undefined') {
      localStorage.setItem('nomeUsuario', this.nomeUsuario);
    }
    this.carregarReceitas();
  }

  carregarReceitas() {
    if (typeof window !== 'undefined') {
      // Busca os dados salvos no localStorage
      const dados = localStorage.getItem('receitas');
      this.receitasSalvas = dados ? JSON.parse(dados) : [];
      
      // Atualiza a lista para o HTML exibir
      this.movimentacoes = this.receitasSalvas;

      // Reseta os valores para calcular do zero com base na lista
      this.receitas = 0;
      this.saldo = 0;

      // Soma os valores das receitas cadastradas
      this.receitasSalvas.forEach(receita => {
        this.receitas += Number(receita.valor);
        this.saldo += Number(receita.valor);
      });
    }
  }

  sair() {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('nomeUsuario');
      localStorage.removeItem('receitas');
    }
    this.nomeUsuario = '';
    this.nomeDigitado = '';
    this.saldo = 0;
    this.receitas = 0;
    this.movimentacoes = [];
  }

  mensagemSaldo() {
    if (this.saldo >= 0) {
      return {
        emoji: '🟢',
        texto: 'Seu saldo está saudável. Continue assim!'
      };
    }
    return {
      emoji: '🔴',
      texto: 'Você gastou mais do que recebeu este mês.'
    };
  }
}