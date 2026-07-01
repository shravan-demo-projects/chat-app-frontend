// src/app/components/signup/signup.component.ts
import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css'],
  imports: [CommonModule, FormsModule] 
})
export class SignupComponent {
  credentials = { userName: '', password: '', role: '' };
  errorMessage: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  signup() {
    this.authService.signup(this.credentials).subscribe(
      (data) => {
        this.router.navigate(['/login']);
      },
      (error) => {
        this.errorMessage = 'Error during signup!';
      }
    );
  }
}
