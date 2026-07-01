// src/app/components/login/login.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
  imports: [FormsModule, CommonModule] 
})
export class LoginComponent {
  credentials = { userName: '', password: '' };
  errorMessage: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    this.authService.login(this.credentials).subscribe(
      (data: any) => {
        this.authService.saveToken(data.token);
        this.router.navigate(['chat']);
      },
      (error) => {
        this.errorMessage = 'Invalid login credentials!';
      }
    );
  }
}
