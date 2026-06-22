import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private key = "userData";

  constructor(private router: Router) {}

  // Salva os dados no navegador
  login(userData: { email: string; nome: string; admin: boolean }): void {
    localStorage.setItem(this.key, JSON.stringify(userData));
  }

  // Busca os dados gravados no navegador
  getUser(): { email: string; nome: string; admin: boolean } | null {
    const data = localStorage.getItem(this.key);
    return data ? JSON.parse(data) : null;
  }

  // Retorna verdadeiro se existir alguém logado
  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  // Apaga os dados e desloga, enviando de volta para a tela de login
  logout(): void {
    localStorage.removeItem(this.key);
    this.router.navigateByUrl("/login");
  }
}