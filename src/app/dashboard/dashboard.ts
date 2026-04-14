import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard {
  private router: Router;
  loggedInUser: string | null = null;
  isAdmin: boolean = false;

  constructor(router: Router) {
    this.router = router;
  }
  logOut(){ 
    this.router.navigate(['/login']);
  }
}
