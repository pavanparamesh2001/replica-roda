// src/app/components/login/login.component.ts
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  
  loginForm: FormGroup;
  isLoading = false;
  loginError = false;
  errorMessage = '';

  loginValidationMessages = {
    email: [
      { type: 'required', message: 'Email is required' },
      { type: 'email', message: 'Enter a valid email' }
    ],
    password: [
      { type: 'required', message: 'Password is required' }
    ]
  };

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private authService: AuthService
  ) {
    this.loginForm = this.fb.group({
      email: [null, [Validators.required, Validators.email]],
      password: [null, Validators.required]
    });
  }

  ngOnInit(): void {}

  login() {
    const { email, password } = this.loginForm.value;

    const adminEmail = 'admin@roda.com';
    const adminPassword = 'Admin@123';

    const agentEmail = 'agent@roda.com';
    const agentPassword = 'Agent@123';

    const accountantEmail = 'accountant@roda.com';
    const accountantPassword = 'Accountant@123';

    const teamleaderEmail = 'teamleader@roda.com';
    const teamleaderPassword = 'TeamLeader@123';

    
    this.loginError = false;
    this.isLoading = true;

    setTimeout(() => {
      this.isLoading = false;

      if (email === adminEmail && password === adminPassword) {
        this.authService.setRole('admin');
        this.router.navigate(['admin/main']);
      } else if (email === agentEmail && password === agentPassword) {
        this.authService.setRole('agent');
        this.router.navigate(['agent/case-list']);
      } else if (email === accountantEmail && password === accountantPassword) {
        this.authService.setRole('accountant');
        this.router.navigate(['accountant/dashboard']);
      } else if (email === teamleaderEmail && password === teamleaderPassword) {
        this.authService.setRole('teamleader');
        this.router.navigate(['teamleader/teamleader-landing']);
      } else {
        this.loginError = true;
        this.errorMessage = '❌ Invalid email or password.';
      }
    }, 1500);
  }
}

