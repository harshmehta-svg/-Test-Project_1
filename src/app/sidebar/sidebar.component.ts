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

  ngOnInit(): void {
    this.buttons = [
      { label: 'Dashboard', action: () => this.navigateToDashboard() },
      { label: 'Settings', action: () => this.openSettings() },
      { label: 'Logout', action: () => this.logout() }
    ];
  }

  navigateToDashboard(): void {
    // Implement navigation logic here, e.g., using Angular Router
    console.log('Navigating to Dashboard');
    // Example using Router:
    // this.router.navigate(['/dashboard']);
  }

  openSettings(): void {
    // Implement settings opening logic here, e.g., opening a modal
    console.log('Opening Settings');
    // Example opening a modal:
    // this.dialog.open(SettingsDialogComponent);
  }

  logout(): void {
    // Implement logout logic here, e.g., clearing authentication tokens
    console.log('Logging out');
    // Example clearing tokens:
    // this.authService.logout();
    // this.router.navigate(['/login']);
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