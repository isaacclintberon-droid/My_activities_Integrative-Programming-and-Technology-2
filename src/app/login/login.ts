import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [CommonModule,FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

    username = '';
  password = '';

  private router: Router;

  constructor(router: Router) {
    this.router = router;
  }
  login() {
    if (this.username === 'admin' && this.password === 'admin123') {
      alert('Welcome Admin!');
      this.router.navigate(['/dashboard']);
    } else if (this.username === 'user' && this.password === 'user123') {
      alert('Welcome User!');
      this.router.navigate(['/portfolio']);
    } else {
      alert('Invalid username or password');
    }
    this.username = '';
    this.password = '';
  }

}
