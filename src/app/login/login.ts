import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true, 
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule 
  ],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {

  loginForm: FormGroup;
  isSignUpMode = false;
  users: any[] = [];

  constructor(private fb: FormBuilder, private router: Router) {
    this.loginForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.email]],
      password: ['', [Validators.required, Validators.minLength(5), Validators.maxLength(10)]],
      confirmPassword: ['']
    });
  }

  toggleSignUp() {
    this.isSignUpMode = !this.isSignUpMode;
    this.loginForm.reset();
  }

  login() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, password } = this.loginForm.value;

    const user = this.users.find(
      u => u.username === username && u.password === password
    );

    if (user) {
      alert('Login successful!');
      this.router.navigate(['/dashboard']); 
    } else {
      alert('Invalid credentials');
    }
  }

  register() {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const { username, email, password, confirmPassword } = this.loginForm.value;

    if (password !== confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    this.users.push({ username, email, password });

    alert('User registered!');
    this.loginForm.reset();
  }

  clearTable() {
    this.users = [];
  }
}