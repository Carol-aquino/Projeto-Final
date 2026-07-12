import { Component } from '@angular/core';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-cabecalho',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './cabecalho.html',
  styleUrl: './cabecalho.css',
})
export class Cabecalho {

  constructor(private router: Router) {}

  logout(): void {

    console.log('Logout executado');

    if (typeof window !== 'undefined') {

      localStorage.clear();

      console.log('LocalStorage após limpar:', localStorage);

    }

    this.router.navigate(['/login']);

  }

}