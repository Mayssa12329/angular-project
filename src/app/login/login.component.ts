import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email: string = '';
  password: string = '';
  errorMessage: string = '';
  isLoading: boolean = false;

  constructor(private authService: AuthService, private router: Router) {
    if (this.authService.isUserLogged()) {
      this.router.navigate(['/dashboard']);
    }
  }

  login(): void {
    this.errorMessage = '';

    // Validation basique
    if (!this.email || !this.password) {
      this.errorMessage = 'Veuillez remplir tous les champs';
      return;
    }

    if (!this.isValidEmail(this.email)) {
      this.errorMessage = 'Format d\'email invalide';
      return;
    }

    if (this.password.length < 6) {
      this.errorMessage = 'Le mot de passe doit contenir au moins 6 caractères';
      return;
    }

    this.isLoading = true;

    setTimeout(() => {
      if (this.authService.login(this.email, this.password)) {
        this.isLoading = false;
        this.router.navigate(['/dashboard']);
      } else {
        this.errorMessage = 'Erreur de connexion';
        this.isLoading = false;
      }
    }, 1500);
  }

  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }
}
