import { Component, OnInit } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter } from 'rxjs/operators';
import { Auth } from './auth.service'; // ATENÇÃO: Se der erro nesta linha, mude para './auth'

interface UserData {
  email: string;
  nome: string;
  admin: boolean;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  title = 'sistemaPalestras';
  userData: UserData | null = null;
  logado: boolean = false;

  constructor(private router: Router, private authService: Auth) {}

  ngOnInit(): void {
    // Checa o login assim que o site abre
    this.logado = this.authService.isLoggedIn();
    this.userData = this.authService.getUser() as UserData | null;

    // Fica escutando as trocas de página para atualizar o menu na mesma hora
    this.router.events
      .pipe(filter((event) => event instanceof NavigationEnd))
      .subscribe(() => {
        this.logado = this.authService.isLoggedIn();
        this.userData = this.authService.getUser() as UserData | null;
      });
  }

  logout(): void {
    this.authService.logout();
    this.logado = false;
    this.userData = null;
  }
}