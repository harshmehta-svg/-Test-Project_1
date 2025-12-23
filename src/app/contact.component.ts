import { Component } from '@angular/core';

@Component({
  selector: 'app-contact',
  template: `
    <div class="contact-container">
      <h1>Contact Us</h1>
      <button class="top-right-button" (click)="onButtonClick()">Contact Support</button>
      <p>If you have any questions or need assistance, please feel free to contact us.</p>
      <p>You can reach us via email at support@example.com or by phone at 555-123-4567.</p>
      <form>
        <label for="name">Name:</label>
        <input type="text" id="name" name="name"><br><br>
        <label for="email">Email:</label>
        <input type="email" id="email" name="email"><br><br>
        <label for="message">Message:</label>
        <textarea id="message" name="message" rows="4" cols="50"></textarea><br><br>
        <input type="submit" value="Submit">
      </form>
    </div>
  `,
  styles: [`
    .contact-container {
      position: relative;
      padding: 20px;
      font-family: Arial, sans-serif;
    }

    .top-right-button {
      position: absolute;
      top: 10px;
      right: 10px;
      background-color: #4CAF50;
      border: none;
      color: white;
      padding: 10px 20px;
      text-align: center;
      text-decoration: none;
      display: inline-block;
      font-size: 16px;
      cursor: pointer;
      border-radius: 5px;
    }

    .top-right-button:hover {
      background-color: #3e8e41;
    }

    label {
      display: inline-block;
      width: 100px;
      text-align: right;
      margin-right: 10px;
    }

    input[type=text], input[type=email], textarea {
      width: 200px;
      padding: 5px;
      border: 1px solid #ccc;
      border-radius: 4px;
      resize: vertical;
    }

    input[type=submit] {
      background-color: #4CAF50;
      color: white;
      padding: 12px 20px;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      float: right;
    }

    input[type=submit]:hover {
      background-color: #3e8e41;
    }
  `]
})
export class ContactComponent {
  onButtonClick(): void {
    // Implement button click logic here, e.g., open a support chat window
    alert('Contact Support button clicked!');
  }
}