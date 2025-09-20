// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userRole: 'admin' | 'agent' | 'accountant' | 'teamleader' | null = null;

  setRole(role: 'admin' | 'agent' | 'accountant' | 'teamleader') {
    this.userRole = role;
  }

  getRole(): 'admin' | 'agent' | 'accountant' | 'teamleader' | null {
    return this.userRole;
  }

  isAdmin(): boolean {
    return this.userRole === 'admin';
  }

  isAgent(): boolean {
    return this.userRole === 'agent';
  }

  isAccountant(): boolean {
    return this.userRole === 'accountant';
  }

  isTeamLeader(): boolean {
    return this.userRole === 'teamleader';
  }

  logout() {
    this.userRole = null;
  }
}
