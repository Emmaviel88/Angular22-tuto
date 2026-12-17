import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-register',
  styleUrl: './register.css',
  templateUrl: './register.html',
})
export class Register {
  private router = inject(Router);

  onRegister() {
    // Handle registration logic here
    this.router.navigate(['/pages/home']);
  }

  onCancel() {
    // Handle cancel logic here
    this.router.navigate(['/pages/login']);
  }
}
