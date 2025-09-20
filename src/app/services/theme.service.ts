// theme.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Theme {
  name: string;
  primary: string;
  secondary: string;
  hover: string;
  text: string;
}

@Injectable({
  providedIn: 'root'
})
export class ThemeService {
  private themes: { [key: string]: Theme } = {
    blue: {
      name: 'Blue',
      primary: 'bg-blue-800',
      secondary: 'bg-blue-700',
      hover: 'hover:bg-white hover:text-blue-900',
      text: 'text-white'
    },
    green: {
      name: 'Green',
      primary: 'bg-green-800',
      secondary: 'bg-green-700',
      hover: 'hover:bg-white hover:text-green-900',
      text: 'text-white'
    },
    red: {
      name: 'Red',
      primary: 'bg-red-800',
      secondary: 'bg-red-700',
      hover: 'hover:bg-white hover:text-red-900',
      text: 'text-white'
    },
    gray: {
      name: 'Gray',
      primary: 'bg-gray-800',
      secondary: 'bg-gray-700',
      hover: 'hover:bg-white hover:text-gray-900',
      text: 'text-white'
    },
    purple: {
      name: 'Purple',
      primary: 'bg-purple-800',
      secondary: 'bg-purple-700',
      hover: 'hover:bg-white hover:text-purple-900',
      text: 'text-white'
    },
    indigo: {
      name: 'Indigo',
      primary: 'bg-indigo-800',
      secondary: 'bg-indigo-700',
      hover: 'hover:bg-white hover:text-indigo-900',
      text: 'text-white'
    }
  };

  private adminThemeSubject = new BehaviorSubject<Theme>(this.themes['blue']);
  private agentThemeSubject = new BehaviorSubject<Theme>(this.themes['green']);

  adminTheme$ = this.adminThemeSubject.asObservable();
  agentTheme$ = this.agentThemeSubject.asObservable();

  constructor() {
    // Load saved themes from localStorage
    const savedAdminTheme = localStorage.getItem('adminTheme');
    const savedAgentTheme = localStorage.getItem('agentTheme');
    
    if (savedAdminTheme && this.themes[savedAdminTheme]) {
      this.adminThemeSubject.next(this.themes[savedAdminTheme]);
    }
    
    if (savedAgentTheme && this.themes[savedAgentTheme]) {
      this.agentThemeSubject.next(this.themes[savedAgentTheme]);
    }
  }

  getAvailableThemes(): Theme[] {
    return Object.values(this.themes);
  }

  setAdminTheme(themeName: string): void {
    if (this.themes[themeName]) {
      this.adminThemeSubject.next(this.themes[themeName]);
      localStorage.setItem('adminTheme', themeName);
    }
  }

  setAgentTheme(themeName: string): void {
    if (this.themes[themeName]) {
      this.agentThemeSubject.next(this.themes[themeName]);
      localStorage.setItem('agentTheme', themeName);
    }
  }

  getCurrentAdminTheme(): Theme {
    return this.adminThemeSubject.value;
  }

  getCurrentAgentTheme(): Theme {
    return this.agentThemeSubject.value;
  }
}