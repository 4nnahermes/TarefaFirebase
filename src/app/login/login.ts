import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../auth/auth-service';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
  usuario = "";
  senha = "";
  erro = signal<boolean>(false);
  authService = inject(AuthService)

  realizarLogin() {
    this.authService.login(this.usuario, this.senha).subscribe(logado => {
      if(logado) {
        alert("Usuario logado com sucesso");
        this.erro.set(false);
      }
      else {
        this.erro.set(true);
      }
    })
  }
}
