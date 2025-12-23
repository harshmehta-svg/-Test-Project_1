import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
  standalone: false
})
export class SidebarComponent implements OnInit {

  buttons: { label: string, action: () => void }[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.buttons = [
      { label: 'Dashboard', action: () => this.navigateToDashboard() },
      { label: 'About', action: () => this.openAboutPage() },
      { label: 'Logout', action: () => this.logout() },
      { label: 'New Button', action: () => this.newButtonAction() }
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

  newButtonAction(): void {
    this.router.navigate(['/new-page']);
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