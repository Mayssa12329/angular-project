import { Component, OnInit } from '@angular/core';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'FirstAPP';
  isAuthenticated$ = this.authService.isAuthenticated$;
  userEmail: string | null = null;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    this.userEmail = this.authService.getUserEmail();
    // Mettre à jour l'email si l'utilisateur se connecte
    this.isAuthenticated$.subscribe(() => {
      this.userEmail = this.authService.getUserEmail();
    });
  }

  logout(): void {
    this.authService.logout();
  }
}
