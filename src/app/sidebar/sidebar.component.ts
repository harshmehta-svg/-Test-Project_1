import { Component, OnInit, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-sidebar',
  template: `
    <div class="sidebar">
      <h2>Options</h2>
      <button (click)="onButtonClick('Option 1')" class="sidebar-button">Option 1</button>
      <button (click)="onButtonClick('Option 2')" class="sidebar-button">Option 2</button>
    </div>
  `,
  styles: [`
    .sidebar {
      width: 250px;
      background-color: #e0e0e0;
      padding: 20px;
      border-right: 1px solid #ccc;
      height: 100vh; /* Make sidebar full height */
      position: fixed; /* Fixed position */
      top: 0;
      left: 0;
      overflow-x: hidden; /* Disable horizontal scroll */
    }

    .sidebar h2 {
      margin-bottom: 20px;
      color: #333;
    }

    .sidebar-button {
      display: block;
      width: 100%;
      padding: 10px;
      margin-bottom: 10px;
      border: none;
      background-color: #4CAF50;
      color: white;
      text-align: left;
      cursor: pointer;
      border-radius: 5px;
      transition: background-color 0.3s;
    }

    .sidebar-button:hover {
      background-color: #367c39;
    }
  `]
})
export class SidebarComponent implements OnInit {

  @Output() buttonClicked = new EventEmitter<string>();

  constructor() { }

  ngOnInit(): void {
  }

  onButtonClick(option: string): void {
    this.buttonClicked.emit(option);
  }
}