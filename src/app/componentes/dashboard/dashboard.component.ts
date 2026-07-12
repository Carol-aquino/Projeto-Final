import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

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
  metas: any[] = [];

  constructor(private router: Router) {}

  ngOnInit(): void {

    if (typeof window !== 'undefined') {

      const nomeSalvo = localStorage.getItem('nomeUsuario');

      if (nomeSalvo) {
        this.nomeUsuario = nomeSalvo;
      }

    }

    this.carregarReceitas();
    this.carregarMetas();

  }

  salvarNome() {

    this.nomeUsuario = this.nomeDigitado;

    if (typeof window !== 'undefined') {

      localStorage.setItem(
        'nomeUsuario',
        this.nomeUsuario
      );

    }

    this.carregarReceitas();
    this.carregarMetas();

  }

  carregarReceitas() {

    if (typeof window === 'undefined') return;

    const receitas = JSON.parse(
      localStorage.getItem('receitas') || '[]'
    );

    const despesas = JSON.parse(
      localStorage.getItem('despesas') || '[]'
    );

    this.receitas = 0;
    this.despesas = 0;

    receitas.forEach((r: any) => {
      this.receitas += Number(r.valor);
    });

    despesas.forEach((d: any) => {
      this.despesas += Number(d.valor);
    });

    this.saldo = this.receitas - this.despesas;

    this.movimentacoes = [
      ...receitas,
      ...despesas
    ];

    this.movimentacoes.sort((a: any, b: any) => {
      return new Date(b.data).getTime() - new Date(a.data).getTime();
    });

    if (this.receitas > 0) {

      this.economia = Math.round(
        (this.saldo / this.receitas) * 100
      );

    } else {

      this.economia = 0;

    }

  }

  carregarMetas() {

    if (typeof window === 'undefined') return;

    this.metas = JSON.parse(
      localStorage.getItem('metas') || '[]'
    );

  }

  excluirMovimentacao(mov: any) {

    if (!confirm('Deseja realmente excluir esta movimentação?')) {
      return;
    }

    if (mov.tipo === 'Receita') {

      let receitas = JSON.parse(
        localStorage.getItem('receitas') || '[]'
      );

      receitas = receitas.filter((r: any) => r !== mov);

      localStorage.setItem(
        'receitas',
        JSON.stringify(receitas)
      );

    } else {

      let despesas = JSON.parse(
        localStorage.getItem('despesas') || '[]'
      );

      despesas = despesas.filter((d: any) => d !== mov);

      localStorage.setItem(
        'despesas',
        JSON.stringify(despesas)
      );

    }

    this.carregarReceitas();

  }

  mensagemSaldo() {

    if (this.saldo > 0) {

      return {
        emoji: '🟢',
        texto: 'Seu saldo está saudável. Continue assim!'
      };

    }

    if (this.saldo === 0) {

      return {
        emoji: '🟡',
        texto: 'Seu saldo está zerado. Fique atento às próximas movimentações.'
      };

    }

    return {

      emoji: '🔴',
      texto: 'Você gastou mais do que recebeu este mês.'

    };

  }

}