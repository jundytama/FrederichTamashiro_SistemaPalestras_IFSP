import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http'; // 1. Importação necessária
import { Auth } from '../auth.service';
import { Router } from '@angular/router';
import { PalestraApi, Palestra } from '../palestra.service';

interface UserData {
  email: string;
  nome: string;
  admin: boolean;
}

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  userData: UserData | null = null;
  palestras: Palestra[] = [];

  constructor(
    private authService: Auth,
    private router: Router,
    private palestraApi: PalestraApi,
    private cd: ChangeDetectorRef,
    private http: HttpClient // 2. Adicionado ao construtor
  ) {}

  ngOnInit(): void {
    this.userData = this.authService.getUser() as UserData | null;
    
    if (!this.userData) {
      this.router.navigateByUrl("/login");
    } else {
      this.palestraApi.listarPalestra().subscribe((dados: Palestra[]) => {
        this.palestras = dados;
        this.cd.detectChanges();
      });
    }
  }

  inscricao(id: number) {
    if (!this.userData?.email) return;

    this.http.post('http://localhost:3000/api/inscricao', {
      email: this.userData.email,
      idPalestra: id
    }).subscribe({
      next: () => {
        alert("Inscrição realizada com sucesso!");
      },
error: (err: any) => { 
  console.log("Erro completo do servidor:", err); // Isso vai aparecer no F12 do navegador
  alert("Erro do servidor: " + JSON.stringify(err.error)); 
}
      //      error: (err: any) => { // 3. Tipagem adicionada aqui
//        alert(err.error?.message || "Erro ao se inscrever.");
//      }
    });
  }
}