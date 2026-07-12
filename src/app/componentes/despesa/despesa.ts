import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-despesa',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './despesa.html',
  styleUrl: './despesa.css'
})
export class Despesa {

  descricao = '';
  categoria = '';
  valor = 0;
  data = '';
  observacao = '';

  constructor(private router: Router) {}

  salvarDespesa() {

    const despesa = {

      descricao: this.descricao,
      categoria: this.categoria,
      valor: this.valor,
      data: this.data,
      observacao: this.observacao,
      tipo: 'Despesa'

    };

    const despesas = JSON.parse(
      localStorage.getItem('despesas') || '[]'
    );

    despesas.push(despesa);

    localStorage.setItem(
      'despesas',
      JSON.stringify(despesas)
    );

    alert('Despesa cadastrada com sucesso!');

    this.router.navigate(['/dashboard']);

  }

}