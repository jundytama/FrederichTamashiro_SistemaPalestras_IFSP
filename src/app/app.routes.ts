import { Routes } from '@angular/router';
import { CadastroComponent } from './cadastro/cadastro.component';
import { LoginComponent } from './login/login.component';
import { HomeComponent } from './home/home.component';
import { CadastrarEventoComponent } from './cadastrar-evento/cadastrar-evento.component';

export const routes: Routes = [
  { path: 'cadastro', component: CadastroComponent },
  { path: 'login', component: LoginComponent },
  { path: 'home', component: HomeComponent },
  { path: 'admin', component: CadastrarEventoComponent }, // <- Nova rota para cadastro de evento
  
  { path: '', redirectTo: '/login', pathMatch: 'full' }
];