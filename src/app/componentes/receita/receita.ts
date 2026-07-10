import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-receita',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './receita.html',
  styleUrl: './receita.css'
})
export class Receita {

  descricao = '';
  categoria = '';
  valor = 0;
  data = '';
  observacao = '';

  constructor(private router: Router) {}

  salvarReceita() {

    const receita = {

      descricao: this.descricao,
      categoria: this.categoria,
      valor: this.valor,
      data: this.data,
      observacao: this.observacao,
      tipo: 'Receita'

    };

    const receitas = JSON.parse(
      localStorage.getItem('receitas') || '[]'
    );

    receitas.push(receita);

    localStorage.setItem(
      'receitas',
      JSON.stringify(receitas)
    );

    alert('Receita cadastrada com sucesso!');

    this.router.navigate(['/dashboard']);

  }

}