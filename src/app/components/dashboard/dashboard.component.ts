// src/app/components/dashboard/dashboard.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router'; // ✅ ajouter Router
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent {
  username: string | null = '';

  // ✅ injecter Router ici
  constructor(private authService: AuthService, private router: Router) {
    this.username = this.authService.getCurrentUser()?.username || 'Utilisateur';
  }

  // ✅ utiliser this.router pour naviguer
  navigateTo(route: string) {
    this.router.navigate([route]);
  }
}
