import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-meta',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule
  ],
  templateUrl: './meta.html',
  styleUrl: './meta.css'
})
export class Meta {

  descricao = '';
  valorMeta = 0;
  valorGuardado = 0;
  dataLimite = '';

  constructor(private router: Router) {}

  salvarMeta() {

    const meta = {

      descricao: this.descricao,
      valorMeta: this.valorMeta,
      valorGuardado: this.valorGuardado,
      dataLimite: this.dataLimite

    };

    const metas = JSON.parse(
      localStorage.getItem('metas') || '[]'
    );

    metas.push(meta);

    localStorage.setItem(
      'metas',
      JSON.stringify(metas)
    );

    alert('Meta cadastrada com sucesso!');

    this.router.navigate(['/dashboard']);

  }

}
