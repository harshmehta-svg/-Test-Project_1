import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css']
})
export class SidebarComponent implements OnInit {

  buttons: { label: string, action: () => void }[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.buttons = [
      { label: 'Dashboard', action: () => this.navigateToDashboard() },
      { label: 'About', action: () => this.openAboutPage() },
      { label: 'Logout', action: () => this.logout() }
    ];
  }

  navigateToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  openAboutPage(): void {
    this.router.navigate(['/about']);
  }

  logout(): void {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }

  onClick(action: () => void): void {
    action();
  }
}