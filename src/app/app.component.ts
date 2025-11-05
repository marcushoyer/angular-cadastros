import { Component } from '@angular/core';
import { RouterOutlet, RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-root',
  standalone: true, // Garante que o componente é standalone
  imports: [
    RouterOutlet,
    RouterModule // IMPORTANTE: Adiciona RouterModule para reconhecer [routerLink]
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Cadastro de Pessoas';
}