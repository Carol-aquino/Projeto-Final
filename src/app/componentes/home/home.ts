import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule
  ],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {

  mostrarAlerta = true;

  nomeUsuario = '';

  ngOnInit(): void {

    if (typeof window !== 'undefined') {

      const nomeSalvo = localStorage.getItem('nomeUsuario');

      if (nomeSalvo) {
        this.nomeUsuario = nomeSalvo;
      }

    }


    setTimeout(() => {

      this.mostrarAlerta = false;

    }, 3000);

  }


  fecharAlerta(): void {

    this.mostrarAlerta = false;

  }

}