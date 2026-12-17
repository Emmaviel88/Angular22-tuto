import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private router = inject(Router);

  onLogin() {
    // Implement login logic here
    // API call to authenticate user

    // Navigate to Home page after successful login
    this.router.navigate(['/pages/home']);
  }

  onRegister() {
    this.router.navigateByUrl('/pages/register');
  }
}
