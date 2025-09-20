// src/app/components/teamleader/teamleader-sidebar/teamleader-sidebar.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-teamleader-sidebar',
  templateUrl: './teamleader-sidebar.component.html',
  styleUrls: ['./teamleader-sidebar.component.css']
})
export class TeamleaderSidebarComponent {
  
  constructor(
    private router: Router,
    private authService: AuthService
  ) { }

  logout() {
    this.authService.logout();
    this.router.navigate(['/auth/login']);
  }
}