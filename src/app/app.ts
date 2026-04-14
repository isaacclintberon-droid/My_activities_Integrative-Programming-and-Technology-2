import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,CommonModule,FormsModule ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
    username = '';
  password = '';

  login() {
    if (this.username === 'admin' && this.password === 'admin123') {
      alert('Welcome Admin!');
    } else if (this.username === 'user' && this.password === 'user123') {
      alert('Welcome User!');
    } else {
      alert('Invalid username or password');
    }
    this.username = '';
    this.password = '';
  }

}
