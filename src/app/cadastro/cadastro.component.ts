import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cadastro',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './cadastro.component.html',
  styleUrls: ['./cadastro.component.css']
})
export class CadastroComponent implements OnInit {
  formularioCadastro!: FormGroup;
  
  // Variáveis adicionadas para corrigir o erro do HTML
  mensagem: string = '';
  tipoMensagem: string = '';

  constructor(
    private formBuilder: FormBuilder,
    private http: HttpClient
  ) {}

  ngOnInit(): void {
    this.formularioCadastro = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      nome: ['', [Validators.required, Validators.minLength(3)]],
      senha: ['', [Validators.required, Validators.minLength(8)]]
    });
  }

  onSubmit(): void {
    if (this.formularioCadastro.valid) {
      const dados = this.formularioCadastro.value;
      this.http.post('http://localhost:3000/cadastro', dados)
        .subscribe({
          next: () => {
            // Atualiza a mensagem de sucesso na tela
            this.mensagem = 'Conta criada com sucesso!';
            this.tipoMensagem = 'success';
            this.formularioCadastro.reset();
          },
          error: (err) => {
            console.error('Erro na requisição:', err);
            // Atualiza a mensagem de erro na tela
            this.mensagem = 'Erro ao tentar criar conta.';
            this.tipoMensagem = 'danger';
          }
        });
    }
  }
}