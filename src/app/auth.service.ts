import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(this.isUserLogged());
  public isAuthenticated$: Observable<boolean> = this.isAuthenticatedSubject.asObservable();

  constructor(private router: Router) {}

  // Vérifier si l'utilisateur est connecté
  isUserLogged(): boolean {
    return !!localStorage.getItem('userToken');
  }

  // Login - Enregistre l'utilisateur
  login(email: string, password: string): boolean {
    if (email && password) {
      const token = btoa(`${email}:${Date.now()}`);
      localStorage.setItem('userToken', token);
      localStorage.setItem('userEmail', email);
      this.isAuthenticatedSubject.next(true);
      return true;
    }
    return false;
  }

  // LOGOUT - Déconnecte l'utilisateur
  logout(): void {
    localStorage.removeItem('userToken');
    localStorage.removeItem('userEmail');
    this.isAuthenticatedSubject.next(false);
    this.router.navigate(['/login']);
  }

  // Récupérer l'email de l'utilisateur
  getUserEmail(): string | null {
    return localStorage.getItem('userEmail');
  }

  // Récupérer le token
  getToken(): string | null {
    return localStorage.getItem('userToken');
  }
}
