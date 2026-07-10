import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rodape',
  imports: [],
  templateUrl: './rodape.html',
  styleUrl: './rodape.css',
})
export class Rodape {

  constructor(private router: Router) {}

  home() {
    this.router.navigate(['/home']);
  }

  dashboard() {
    this.router.navigate(['/dashboard']);
  }

  sair() {
    localStorage.removeItem('usuario');
    this.router.navigate(['/login']);
  }

}