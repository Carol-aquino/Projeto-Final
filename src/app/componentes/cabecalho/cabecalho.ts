import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cabecalho',
  imports: [RouterLink],
  templateUrl: './cabecalho.html',
  styleUrl: './cabecalho.css',
})
export class Cabecalho {

  constructor(private router: Router) {}

  logout(): void {
    // Proteção para não quebrar o SSR (Server-Side Rendering)
    if (typeof window !== 'undefined') {
      localStorage.removeItem('usuario');      // Remove o login
      localStorage.removeItem('nomeUsuario');  // Remove o nome para pedir de novo
      localStorage.removeItem('receitas');     // Zera as finanças da tabela
      // Se você tiver criado chaves para 'despesas' no futuro, apague-as aqui também!
    }
    
    this.router.navigate(['/login']);
  }

}