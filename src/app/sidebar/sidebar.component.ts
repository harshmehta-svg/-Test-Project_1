import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  standalone: false
})
export class SidebarComponent implements OnInit {

  constructor(private router: Router) {}

  buttons: { label: string, action: () => void }[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.buttons = [
      { label: 'Dashboard', action: () => this.navigateToDashboard() },
      { label: 'Contact', action: () => this.navigateToContact() },
      { label: 'About', action: () => this.openAboutPage() },
      { label: 'Logout', action: () => this.logout() }
    ];
  }

  navigateToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }

  navigateToContact(): void {
    this.router.navigate(['/contact']);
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

  onButtonClick(buttonName: string): void {
    console.log(`${buttonName} clicked`);

    if (buttonName === 'Button 1') {
      this.router.navigate(['/home']);
    } else if (buttonName === 'Button 2') {
      this.router.navigate(['/about']);
    } else if (buttonName === 'Button 3') {
      this.router.navigate(['/contact']);
    }
  }
}